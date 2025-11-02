-- NOTE: This script is idempotent where possible. You can re-run safely.
-- Helpful extension for UUID generation used by gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ================================================
-- 1. PROFILES TABLE
-- ================================================

-- Create profiles table for user information
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  last_name TEXT,
  role TEXT CHECK (role IN ('admin', 'organization', 'teacher', 'student')) NOT NULL,
  phone_number TEXT,
  organization TEXT,
  avatar_url TEXT,
  bio TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_organization ON public.profiles(organization);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" 
  ON public.profiles FOR SELECT 
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE 
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT 
  WITH CHECK (auth.uid() = id);

-- Admins can view all profiles
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ================================================
-- 2. ORGANIZATIONS TABLE
-- ================================================

CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT CHECK (type IN ('school', 'coaching_center', 'university', 'other')) DEFAULT 'school',
  email TEXT,
  phone TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  website TEXT,
  logo_url TEXT,
  subscription_tier TEXT CHECK (subscription_tier IN ('free', 'basic', 'premium', 'enterprise')) DEFAULT 'free',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_organizations_type ON public.organizations(type);

-- Ensure RLS is on
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;

-- Authenticated users can read organizations (keeps Admin and non-admin lists working)
DROP POLICY IF EXISTS "Organizations are viewable by authenticated users" ON public.organizations;
CREATE POLICY "Organizations are viewable by authenticated users"
  ON public.organizations FOR SELECT
  TO authenticated
  USING (true);

-- NEW: allow 'organization' and 'admin' roles to insert a row in organizations
-- This enables automatic org creation when an organization/admin signs in the first time
DROP POLICY IF EXISTS "Organization owners can insert organizations" ON public.organizations;
CREATE POLICY "Organization owners can insert organizations"
  ON public.organizations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role IN ('admin','organization')
    )
  );

-- Admins can manage everything (insert/update/delete/select)
DROP POLICY IF EXISTS "Admins can manage organizations" ON public.organizations;
CREATE POLICY "Admins can manage organizations"
  ON public.organizations FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ================================================
-- 3. EVALUATIONS TABLE
-- ================================================

CREATE TABLE IF NOT EXISTS public.evaluations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  organization_id UUID REFERENCES public.organizations ON DELETE SET NULL,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_size BIGINT,
  mime_type TEXT,
  status TEXT CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')) DEFAULT 'pending',
  score NUMERIC(5,2),
  max_score NUMERIC(5,2) DEFAULT 100,
  percentage NUMERIC(5,2) GENERATED ALWAYS AS (
    CASE 
      WHEN max_score > 0 THEN (score / max_score * 100)
      ELSE NULL
    END
  ) STORED,
  feedback JSONB,
  ai_model TEXT,
  processing_time NUMERIC(10,2),
  error_message TEXT,
  reviewed_by UUID REFERENCES auth.users ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_evaluations_user_id ON public.evaluations(user_id);
CREATE INDEX IF NOT EXISTS idx_evaluations_status ON public.evaluations(status);
CREATE INDEX IF NOT EXISTS idx_evaluations_created_at ON public.evaluations(created_at DESC);

ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own evaluations" ON public.evaluations;
CREATE POLICY "Users can view their own evaluations"
  ON public.evaluations FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own evaluations" ON public.evaluations;
CREATE POLICY "Users can insert their own evaluations"
  ON public.evaluations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own pending evaluations" ON public.evaluations;
CREATE POLICY "Users can update their own pending evaluations"
  ON public.evaluations FOR UPDATE
  USING (auth.uid() = user_id AND status = 'pending');

DROP POLICY IF EXISTS "Teachers can view organization evaluations" ON public.evaluations;
CREATE POLICY "Teachers can view organization evaluations"
  ON public.evaluations FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() 
      AND role IN ('teacher', 'organization')
      AND organization = (
        SELECT organization FROM public.profiles WHERE id = evaluations.user_id
      )
    )
  );

DROP POLICY IF EXISTS "Admins can view all evaluations" ON public.evaluations;
CREATE POLICY "Admins can view all evaluations"
  ON public.evaluations FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ================================================
-- 4. EVALUATION COMMENTS TABLE
-- ================================================

CREATE TABLE IF NOT EXISTS public.evaluation_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  evaluation_id UUID REFERENCES public.evaluations ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comments_evaluation_id ON public.evaluation_comments(evaluation_id);

ALTER TABLE public.evaluation_comments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view comments on their evaluations" ON public.evaluation_comments;
CREATE POLICY "Users can view comments on their evaluations"
  ON public.evaluation_comments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.evaluations
      WHERE id = evaluation_comments.evaluation_id
      AND user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can add comments" ON public.evaluation_comments;
CREATE POLICY "Users can add comments"
  ON public.evaluation_comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ================================================
-- 5. FUNCTIONS & TRIGGERS
-- ================================================

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, first_name, last_name, role, phone_number, organization)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'student'),
    COALESCE(NEW.raw_user_meta_data->>'phone_number', ''),
    COALESCE(NEW.raw_user_meta_data->>'organization', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call handle_new_user function
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
DROP TRIGGER IF EXISTS set_updated_at ON public.profiles;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON public.organizations;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.organizations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON public.evaluations;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.evaluations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ================================================
-- 6. STORAGE BUCKETS & POLICIES
-- ================================================

-- Create storage bucket for exam PDFs (run this in Supabase dashboard or via API)
-- Bucket name: exam-pdfs
-- Public: false (private bucket)

-- Storage policies for exam-pdfs bucket
-- Allow authenticated users to upload PDFs
INSERT INTO storage.buckets (id, name, public)
VALUES ('exam-pdfs', 'exam-pdfs', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can upload exam PDFs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'exam-pdfs');

-- Allow users to read their own PDFs
DROP POLICY IF EXISTS "Users can read their own exam PDFs" ON storage.objects;
CREATE POLICY "Users can read their own exam PDFs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'exam-pdfs' 
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Allow users to delete their own PDFs
DROP POLICY IF EXISTS "Users can delete their own exam PDFs" ON storage.objects;
CREATE POLICY "Users can delete their own exam PDFs"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'exam-pdfs' 
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

-- Admins can access all PDFs
DROP POLICY IF EXISTS "Admins can manage all exam PDFs" ON storage.objects;
CREATE POLICY "Admins can manage all exam PDFs"
  ON storage.objects FOR ALL
  TO authenticated
  USING (
    bucket_id = 'exam-pdfs' 
    AND EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- ================================================
-- 7. HELPER VIEWS (Optional but useful)
-- ================================================

-- View for evaluation statistics by user
CREATE OR REPLACE VIEW public.user_evaluation_stats AS
SELECT 
  user_id,
  COUNT(*) as total_evaluations,
  COUNT(*) FILTER (WHERE status = 'completed') as completed_evaluations,
  COUNT(*) FILTER (WHERE status = 'failed') as failed_evaluations,
  AVG(score) FILTER (WHERE status = 'completed') as average_score,
  AVG(processing_time) FILTER (WHERE status = 'completed') as avg_processing_time
FROM public.evaluations
GROUP BY user_id;

-- ================================================
-- 8. SAMPLE DATA (Optional - for testing)
-- ================================================

-- Insert demo organizations to match seedData.json (optional)
INSERT INTO public.organizations (name)
VALUES 
  ('APJ Abdul Kalam University'),
  ('Elite Coaching Center'),
  ('Riverside Government College'),
  ('Shri Ji Baba School')
ON CONFLICT DO NOTHING;

-- ================================================
-- VERIFICATION QUERIES
-- ================================================

-- Tables exist?
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('profiles', 'organizations', 'evaluations', 'evaluation_comments');

-- RLS enabled?
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('profiles', 'organizations', 'evaluations');

-- Triggers present?
SELECT trigger_name, event_object_table 
FROM information_schema.triggers 
WHERE trigger_schema = 'public';

-- ================================================
-- NOTES
-- ================================================
-- 1. Make sure to enable Email Auth in Supabase Dashboard > Authentication > Providers
-- 2. Configure email templates for confirmation and password reset
-- 3. Set Site URL and Redirect URLs in Authentication settings
-- 4. Creating Auth users (admin/organization/teacher/student) cannot be done via SQL; use the Admin API or the provided seed script:
--    npm run seed      (non-destructive)  or  npm run seed:reset (wipe + seed)
-- 5. Consider adding indexes for frequently queried columns
-- 6. Monitor RLS policies to ensure proper access control
-- 7. Regularly backup your database
-- ================================================
