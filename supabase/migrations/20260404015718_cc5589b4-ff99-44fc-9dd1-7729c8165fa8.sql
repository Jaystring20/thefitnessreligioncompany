INSERT INTO public.user_roles (user_id, role)
VALUES ('d06dd191-caf1-48a5-8967-05716e25bf08', 'admin')
ON CONFLICT (user_id, role) DO NOTHING;