import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useToast } from './ToastContext';
import { getUserProfile, upsertUserProfile } from '../lib/userProfile';
import { ensureOrganizationForUser } from '../lib/orgService';
import seed from '../../seeds/seedData.json';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const { show } = useToast();
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
      // If no Supabase session but a demo session exists, restore it
      if (!session) {
        try {
          const raw = localStorage.getItem('demo_session');
          if (raw) {
            const demo = JSON.parse(raw);
            setSession(demo);
            setUser(demo?.user || null);
          }
        } catch (e) { void e }
      }
      // Ensure org exists even on hard refresh with an existing session
      if (session?.user) {
        try {
          await ensureOrganizationForUser(session.user);
        } catch (e) {
          console.warn('Org ensure (initial) failed', e);
        }
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
      // Gate toasts so they only appear for explicit user actions
      const intent = localStorage.getItem('auth_intent');
      if (event === 'SIGNED_IN' && intent === 'signin') {
        show('Signed in successfully', { type: 'success' });
        localStorage.removeItem('auth_intent');
      }
      if (event === 'SIGNED_OUT' && intent === 'signout') {
        show('Signed out successfully', { type: 'info' });
        localStorage.removeItem('auth_intent');
      }
      // Clear any stale intent on initial load
      if (event === 'INITIAL_SESSION') {
        localStorage.removeItem('auth_intent');
      }

      // Ensure a profile row exists for OAuth sign-ins or first-time logins
      if (event === 'SIGNED_IN' && session?.user) {
        try {
          const { data: profile } = await getUserProfile(session.user.id);
          if (!profile) {
            const meta = session.user.user_metadata || {};
            await upsertUserProfile(session.user.id, {
              email: session.user.email,
              first_name: meta.first_name || meta.given_name || '',
              last_name: meta.last_name || meta.family_name || '',
              role: meta.role || 'organization',
              organization: meta.organization || '',
              phone_number: meta.phone_number || '',
            });
          }
          // Best-effort: ensure an organization record exists for organization/admin users
          await ensureOrganizationForUser(session.user);
        } catch (e) {
          // Non-blocking: fail silently to avoid breaking sign-in
          console.warn('Profile ensure failed', e);
        }
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async ({ email, password, metadata = {} }) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const signIn = async ({ email, password, role }) => {
    try { localStorage.setItem('auth_intent', 'signin'); } catch (e) { void e }
    // Race Supabase sign-in with a short timeout so we can fall back to demo quickly
    const supa = supabase.auth.signInWithPassword({ email, password });
    const timed = new Promise((resolve) =>
      setTimeout(() => resolve({ data: null, error: new Error('TIMEOUT') }), 3500)
    );
    let result;
    try {
      result = await Promise.race([supa, timed]);
    } catch (err) {
      result = { data: null, error: err };
    }

    if (result && !result.error && result.data) {
      // Let onAuthStateChange populate context
      return { data: result.data, error: null };
    }

    // Offline/demo fallback using seeds if credentials match
    try {
      const match = findSeedUser(email);
      if (match && match.password === password) {
        const resolvedRole = match.role || role || 'organization';
        const fakeUser = {
          id: `demo-${resolvedRole}-${email}`,
          email,
          user_metadata: { role: resolvedRole, name: match.name || '' },
          app_metadata: { provider: 'demo' },
        };
        const fakeSession = {
          user: fakeUser,
          access_token: 'demo',
          token_type: 'bearer',
          expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
        };
        setUser(fakeUser);
        setSession(fakeSession);
        try { localStorage.setItem('demo_session', JSON.stringify(fakeSession)); } catch (e) { void e }
        return { data: { user: fakeUser }, error: null };
      }
    } catch (e) { void e }

    return { data: null, error: result?.error || new Error('Sign-in failed') };
  };

  const signOut = async () => {
    // Optimistically clear local auth state so UI updates immediately
    try { localStorage.setItem('auth_intent', 'signout'); } catch (e) { void e }
    setUser(null);
    setSession(null);
    try { localStorage.removeItem('demo_session'); } catch (e) { void e }

    // Attempt remote sign-out but don't block UI; race with a short timeout
    try {
      const signOutPromise = supabase.auth.signOut();
      const timeout = new Promise((resolve) => setTimeout(() => resolve({ error: null, _timeout: true }), 1500));
      const result = await Promise.race([signOutPromise, timeout]);
      // If Supabase responded with an error, surface it; otherwise treat as success
      const maybeError = result && typeof result === 'object' && 'error' in result ? result.error : null;
      return { error: maybeError };
    } catch {
      // Network or other unexpected errors shouldn't block logout UX
      return { error: null };
    }
  };

  // Helper: find user in seed data for offline/demo sign-in
  const findSeedUser = (email) => {
    if (!email) return null;
    const e = email.toLowerCase();
    if (seed?.admin && seed.admin.email?.toLowerCase() === e) {
      return { role: 'admin', password: seed.admin.password, name: seed.admin.name };
    }
    for (const org of seed?.organisations || []) {
      if (org.email?.toLowerCase() === e) {
        return { role: 'organization', password: org.password, name: org.name };
      }
      for (const t of org.teachers || []) {
        if (t.email?.toLowerCase() === e) {
          return { role: 'teacher', password: t.password, name: t.name };
        }
      }
      for (const s of org.students || []) {
        if (s.email?.toLowerCase() === e) {
          return { role: 'student', password: s.password, name: s.name };
        }
      }
    }
    return null;
  };

  const signInWithProvider = async (provider) => {
    try {
      localStorage.setItem('auth_intent', 'signin');
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          // Return to the current site after OAuth; show Google account chooser
          redirectTo: window.location.origin,
          queryParams: { prompt: 'select_account' },
        },
      });
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const resetPassword = async (email) => {
    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const updatePassword = async (newPassword) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    signInWithProvider,
    resetPassword,
    updatePassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
