# Supabase Integration - Quick Reference

## Overview
This project uses Supabase for:
- **Authentication** (sign up, sign in, password reset)
- **Database** (user profiles, evaluations, organizations)
- **Storage** (PDF file uploads)

## Files Created/Modified

### New Files
- `src/contexts/AuthContext.jsx` - React Context for authentication
- `src/lib/userProfile.js` - Helper functions for user profiles
- `src/components/ProtectedRoute.jsx` - Route guard for authenticated pages
- `SUPABASE_SETUP.md` - Complete setup instructions

### Modified Files
- `src/App.jsx` - Wrapped with AuthProvider
- `src/Routes.jsx` - Added ProtectedRoute for dashboards
- `src/pages/authentication-portal/components/LoginForm.jsx` - Supabase auth integration
- `src/pages/authentication-portal/components/RegisterForm.jsx` - Supabase auth integration

## Quick Start

### 1. Install Dependencies (Already Done)
```bash
npm install @supabase/supabase-js
```

### 2. Configure Environment Variables
Update `.env` with your Supabase credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set Up Database
Run the SQL commands from `SUPABASE_SETUP.md` in your Supabase SQL Editor.

### 4. Start Development Server
```bash
npm run dev
```

## Usage Examples

### Using Auth in Components

```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, signIn, signOut, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {user ? (
        <>
          <p>Welcome, {user.email}!</p>
          <button onClick={signOut}>Sign Out</button>
        </>
      ) : (
        <p>Please sign in</p>
      )}
    </div>
  );
}
```

### Sign Up New User

```javascript
const { signUp } = useAuth();

const handleSignUp = async () => {
  const { data, error } = await signUp({
    email: 'user@example.com',
    password: 'password123',
    metadata: {
      first_name: 'John',
      last_name: 'Doe',
      role: 'teacher'
    }
  });

  if (error) {
    console.error('Sign up error:', error.message);
  } else {
    console.log('User created:', data.user);
  }
};
```

### Sign In User

```javascript
const { signIn } = useAuth();

const handleSignIn = async () => {
  const { data, error } = await signIn({
    email: 'user@example.com',
    password: 'password123'
  });

  if (error) {
    console.error('Sign in error:', error.message);
  } else {
    console.log('Signed in:', data.user);
  }
};
```

### Working with User Profiles

```javascript
import { getUserProfile, updateUserProfile } from '../lib/userProfile';

// Get profile
const { data: profile, error } = await getUserProfile(userId);

// Update profile
const { data, error } = await updateUserProfile(userId, {
  first_name: 'Jane',
  phone_number: '+1234567890'
});
```

### Protected Routes

```javascript
// In Routes.jsx
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute allowedRoles={['teacher', 'student']}>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

## Database Schema

### profiles table
- `id` (UUID, primary key, references auth.users)
- `email` (TEXT, unique)
- `first_name` (TEXT)
- `last_name` (TEXT)
- `role` (TEXT: admin, organization, teacher, student)
- `phone_number` (TEXT)
- `organization` (TEXT)
- `avatar_url` (TEXT)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

### evaluations table
- `id` (UUID, primary key)
- `user_id` (UUID, foreign key to auth.users)
- `organization_id` (UUID, foreign key to organizations)
- `file_name` (TEXT)
- `file_url` (TEXT)
- `status` (TEXT: pending, processing, completed, failed)
- `score` (NUMERIC)
- `max_score` (NUMERIC)
- `feedback` (JSONB)
- `processing_time` (NUMERIC)
- `created_at` (TIMESTAMPTZ)
- `updated_at` (TIMESTAMPTZ)

## Common Tasks

### Check if User is Authenticated
```javascript
const { user } = useAuth();
const isAuthenticated = !!user;
```

### Get Current User's Role
```javascript
const { user } = useAuth();
const role = user?.user_metadata?.role;
```

### Sign Out User
```javascript
const { signOut } = useAuth();
await signOut();
```

### Reset Password
```javascript
const { resetPassword } = useAuth();
const { error } = await resetPassword('user@example.com');
```

### Update Password
```javascript
const { updatePassword } = useAuth();
const { error } = await updatePassword('newPassword123');
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |

## Troubleshooting

### "Missing Supabase environment variables" Error
- Ensure `.env` file exists in project root
- Restart dev server after updating `.env`

### User not authenticated after sign up
- Check email for confirmation link
- Verify email auth is enabled in Supabase dashboard

### RLS policy errors
- Ensure all policies are created correctly
- Check that RLS is enabled on tables
- Verify user has correct role in metadata

## Next Steps

1. ✅ Set up Supabase project and database
2. ✅ Integrate authentication in login/register forms
3. ✅ Add protected routes
4. 🔲 Create file upload functionality for PDFs
5. 🔲 Implement AI evaluation API
6. 🔲 Add real-time subscriptions for live updates
7. 🔲 Set up storage policies for file access

## Resources

- [Full Setup Guide](./SUPABASE_SETUP.md)
- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Guide](https://supabase.com/docs/guides/auth)
