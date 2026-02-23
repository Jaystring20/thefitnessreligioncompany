
-- Create enum for hub categories
CREATE TYPE public.hub_category AS ENUM ('gym_club', 'campus', 'organization', 'individual_family');

-- Profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view profiles"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Community Hubs table
CREATE TABLE public.community_hubs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  category hub_category NOT NULL,
  description TEXT,
  location TEXT,
  logo_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.community_hubs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view hubs"
  ON public.community_hubs FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create hubs"
  ON public.community_hubs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Creators can update their hubs"
  ON public.community_hubs FOR UPDATE
  TO authenticated
  USING (auth.uid() = created_by);

-- Community Memberships table
CREATE TABLE public.community_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  hub_id UUID NOT NULL REFERENCES public.community_hubs(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, hub_id)
);

ALTER TABLE public.community_memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view memberships"
  ON public.community_memberships FOR SELECT USING (true);

CREATE POLICY "Authenticated users can join hubs"
  ON public.community_memberships FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave hubs"
  ON public.community_memberships FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Seed data: Gym Clubs
INSERT INTO public.community_hubs (name, slug, category, location, is_verified, description) VALUES
  ('Fitness Religion HQ', 'fitness-religion-hq', 'gym_club', 'Lagos, Nigeria', true, 'The home base of the Fitness Religion movement'),
  ('Novare Fitness Club', 'novare-fitness-club', 'gym_club', 'Lagos, Nigeria', true, 'Premium fitness club in the heart of Lagos'),
  ('i-Fitness', 'i-fitness', 'gym_club', 'Lagos, Nigeria', true, 'Affordable fitness chain across Nigeria'),
  ('Body & Soul Gym', 'body-and-soul-gym', 'gym_club', 'Lagos, Nigeria', true, 'Full-service gym and wellness center'),
  ('Fitness Plus Gym', 'fitness-plus-gym', 'gym_club', 'Abuja, Nigeria', true, 'Leading gym in the capital city'),
  ('Palms Fitness', 'palms-fitness', 'gym_club', 'Lagos, Nigeria', true, 'Fitness center at The Palms Shopping Mall'),
  ('Jetts Fitness Nigeria', 'jetts-fitness-nigeria', 'gym_club', 'Lagos, Nigeria', true, '24/7 gym with flexible memberships'),
  ('Wellness Arena', 'wellness-arena', 'gym_club', 'Port Harcourt, Nigeria', true, 'Top fitness facility in Port Harcourt');

-- Seed data: Campuses
INSERT INTO public.community_hubs (name, slug, category, location, is_verified, description) VALUES
  ('University of Lagos (UNILAG)', 'unilag', 'campus', 'Akoka, Lagos', true, 'University of Lagos fitness community'),
  ('Lagos State University (LASU)', 'lasu', 'campus', 'Ojo, Lagos', true, 'LASU campus fitness community'),
  ('University of Ibadan', 'university-of-ibadan', 'campus', 'Ibadan, Oyo', true, 'UI campus fitness community'),
  ('Covenant University', 'covenant-university', 'campus', 'Ota, Ogun', true, 'Covenant University fitness community'),
  ('Babcock University', 'babcock-university', 'campus', 'Ilishan-Remo, Ogun', true, 'Babcock University fitness community'),
  ('University of Benin (UNIBEN)', 'uniben', 'campus', 'Benin City, Edo', true, 'UNIBEN campus fitness community'),
  ('Obafemi Awolowo University (OAU)', 'oau', 'campus', 'Ile-Ife, Osun', true, 'OAU campus fitness community'),
  ('University of Nigeria Nsukka (UNN)', 'unn', 'campus', 'Nsukka, Enugu', true, 'UNN campus fitness community'),
  ('Ahmadu Bello University (ABU)', 'abu', 'campus', 'Zaria, Kaduna', true, 'ABU campus fitness community'),
  ('University of Ilorin (UNILORIN)', 'unilorin', 'campus', 'Ilorin, Kwara', true, 'UNILORIN campus fitness community');

-- Seed data: Individual/Family
INSERT INTO public.community_hubs (name, slug, category, location, is_verified, description) VALUES
  ('Independent Movers', 'independent-movers', 'individual_family', 'Nationwide', true, 'For individuals and families moving together independently');
