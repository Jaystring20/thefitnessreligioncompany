
ALTER TABLE public.challenge_registrations
  ADD COLUMN onboarding_status text NOT NULL DEFAULT 'registered',
  ADD COLUMN admin_notes text;

CREATE POLICY "Admins can update registrations"
  ON public.challenge_registrations FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
