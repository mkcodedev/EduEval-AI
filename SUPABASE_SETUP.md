# Supabase Setup Guide for EduEval AI

This guide will help you set up Supabase as the backend, database, and authentication provider for the EduEval AI exam evaluation platform.

## Prerequisites

- A Supabase account (sign up at https://supabase.com)
- Node.js and npm installed
- The project already has `@supabase/supabase-js` installed

## Step 1: Create a Supabase Project

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in your project details:
   - Name: `edueval-ai` (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Select the closest region to your users
4. Click "Create new project"
5. Wait for the project to be provisioned (usually takes 1-2 minutes)

## Step 2: Get Your API Keys

1. In your Supabase project dashboard, go to **Settings** → **API**
2. You'll find two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **Anon/Public Key** (a long JWT token)

## Step 3: Update Environment Variables

The `.env` file already has placeholders. Update it with your actual Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Important:** Never commit your actual API keys to version control!

## Step 4: Set Up Database Schema

Go to the **SQL Editor** in your Supabase dashboard and run the following SQL commands:

### 1. Create Profiles Table

```sql
-- Enable Row Level Security
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  role TEXT CHECK (role IN ('admin', 'organization', 'teacher', 'student')),
  phone_number TEXT,
  organization TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- Create a trigger to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name',
    NEW.raw_user_meta_data->>'role'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger the function every time a user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

### 2. Create Organizations Table (Optional)

```sql
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT CHECK (type IN ('school', 'coaching_center', 'university')),
  email TEXT,
  phone TEXT,
  address TEXT,
  website TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Organizations are viewable by authenticated users"
  ON public.organizations FOR SELECT
  TO authenticated
  USING (true);
```

### 3. Create Evaluations Table (for PDF exam evaluations)

```sql
CREATE TABLE IF NOT EXISTS public.evaluations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  organization_id UUID REFERENCES public.organizations ON DELETE SET NULL,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending', 'processing', 'completed', 'failed')) DEFAULT 'pending',
  score NUMERIC(5,2),
  max_score NUMERIC(5,2),
  feedback JSONB,
  processing_time NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own evaluations"
  ON public.evaluations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own evaluations"
  ON public.evaluations FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### 4. Create Storage Bucket for PDF Files

Go to **Storage** in your Supabase dashboard:

1. Click "Create a new bucket"
2. Name: `exam-pdfs`
3. Set to **Private** (only authenticated users can access)
4. Click "Create bucket"

Then add these policies in the SQL Editor:

```sql
-- Allow authenticated users to upload PDFs
CREATE POLICY "Authenticated users can upload exam PDFs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'exam-pdfs');

-- Allow users to read their own PDFs
CREATE POLICY "Users can read their own exam PDFs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'exam-pdfs' AND auth.uid()::text = (storage.foldername(name))[1]);
```

## Step 5: Configure Authentication

In your Supabase dashboard, go to **Authentication** → **Settings**:

### Email Settings
1. **Site URL**: Set to your app URL (e.g., `http://localhost:4028` for local dev)
2. **Redirect URLs**: Add:
   - `http://localhost:4028/**` (for development)
   - Your production URL when deployed

### Email Templates (Optional)
Customize email templates for:
- Confirmation emails
- Password reset emails
- Magic link emails

## Step 6: Test the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `/authentication-portal`

3. Try registering a new user:
   - Fill in the registration form
   - Check your email for the confirmation link
   - After confirming, you should be able to sign in

4. Test login with your registered credentials

## Available Auth Hooks and Functions

The project includes a custom `AuthContext` with these methods:

```javascript
import { useAuth } from './contexts/AuthContext';

const { 
  user,           // Current user object
  session,        // Current session
  loading,        // Loading state
  signUp,         // Register new user
  signIn,         // Sign in existing user
  signOut,        // Sign out
  resetPassword,  // Send password reset email
  updatePassword  // Update user password
} = useAuth();
```

## Example Usage

### Sign Up
```javascript
const { data, error } = await signUp({
  email: 'user@example.com',
  password: 'securepassword',
  metadata: {
    first_name: 'John',
    last_name: 'Doe',
    role: 'teacher'
  }
});
```

### Sign In
```javascript
const { data, error } = await signIn({
  email: 'user@example.com',
  password: 'securepassword'
});
```

### Access User Data
```javascript
const { user } = useAuth();

if (user) {
  console.log('User ID:', user.id);
  console.log('Email:', user.email);
  console.log('Metadata:', user.user_metadata);
}
```

## Database Helper Functions

The project includes helper functions in `src/lib/userProfile.js`:

- `getUserProfile(userId)` - Get user profile
- `upsertUserProfile(userId, profileData)` - Create/update profile
- `updateUserProfile(userId, updates)` - Update specific fields
- `getUserRole(userId)` - Get user's role

## Troubleshooting

### "Missing Supabase environment variables" Error
- Make sure `.env` file exists in the project root
- Verify that `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
- Restart the dev server after updating `.env`

### Email Confirmation Not Sent
- Check **Authentication** → **Settings** → **Email Auth** is enabled
- Verify SMTP settings if using custom email provider
- Check spam folder

### RLS Policies Not Working
- Ensure Row Level Security is enabled on tables
- Check that policies are created correctly
- Test policies in the SQL Editor with sample queries

## Security Best Practices

1. **Never expose your service_role key** - only use the anon/public key in client code
2. **Always use Row Level Security (RLS)** on tables containing user data
3. **Validate user input** before sending to Supabase
4. **Use environment variables** for sensitive data
5. **Enable MFA** for admin accounts in production

## Next Steps

1. Set up file storage for PDF uploads
2. Create API endpoints for AI evaluation
3. Add real-time subscriptions for live updates
4. Implement role-based access control (RBAC)
5. Set up database backups and monitoring

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Auth Helpers](https://supabase.com/docs/guides/auth)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Supabase Storage Guide](https://supabase.com/docs/guides/storage)

## Support

For issues related to Supabase integration:
1. Check the [Supabase Community](https://github.com/supabase/supabase/discussions)
2. Review the project's authentication implementation
3. Test with Supabase SQL Editor and logs
