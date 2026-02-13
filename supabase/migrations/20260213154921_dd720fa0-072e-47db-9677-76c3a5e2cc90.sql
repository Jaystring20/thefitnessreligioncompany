
CREATE TABLE public.challenge_registrations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  gender TEXT,
  age_group TEXT,
  hub_location TEXT NOT NULL,
  tracking_device TEXT NOT NULL DEFAULT 'manual',
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  tshirt_size TEXT,
  includes_event_pass BOOLEAN NOT NULL DEFAULT true,
  registered_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.challenge_registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register"
  ON public.challenge_registrations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "No public select"
  ON public.challenge_registrations FOR SELECT
  TO authenticated
  USING (false);
