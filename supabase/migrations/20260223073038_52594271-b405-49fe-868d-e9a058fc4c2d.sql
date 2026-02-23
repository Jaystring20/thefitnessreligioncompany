
-- Allow admins to read challenge_registrations
DROP POLICY "No public select" ON public.challenge_registrations;
CREATE POLICY "Admins can view registrations"
  ON public.challenge_registrations FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- Allow admins to read contact_submissions
DROP POLICY "No public read access" ON public.contact_submissions;
CREATE POLICY "Admins can view contacts"
  ON public.contact_submissions FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));
