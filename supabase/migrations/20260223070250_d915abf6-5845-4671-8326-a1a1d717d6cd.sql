
-- Rate limiting table to track submissions per IP per endpoint
CREATE TABLE public.rate_limit_logs (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ip_address text NOT NULL,
  endpoint text NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Index for fast lookups
CREATE INDEX idx_rate_limit_ip_endpoint_time ON public.rate_limit_logs (ip_address, endpoint, created_at DESC);

-- Enable RLS
ALTER TABLE public.rate_limit_logs ENABLE ROW LEVEL SECURITY;

-- Edge functions use service role, so no public policies needed
-- Deny all public access
CREATE POLICY "No public access" ON public.rate_limit_logs FOR ALL USING (false);

-- Auto-cleanup: delete logs older than 1 hour via a scheduled function
CREATE OR REPLACE FUNCTION public.cleanup_rate_limit_logs()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  DELETE FROM public.rate_limit_logs WHERE created_at < now() - interval '1 hour';
$$;
