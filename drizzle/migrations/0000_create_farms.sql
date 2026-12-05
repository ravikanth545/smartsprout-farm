CREATE TABLE public.farms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid(),
  name text NOT NULL DEFAULT 'My Farm',
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  crop_id text,
  start_date date,
  observations jsonb NOT NULL DEFAULT '[]'::jsonb,
  done_weeks jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.farms TO authenticated;
GRANT ALL ON public.farms TO service_role;
ALTER TABLE public.farms ENABLE ROW LEVEL SECURITY;
CREATE INDEX farms_user_created_idx ON public.farms (user_id, created_at desc);
CREATE POLICY "Owners select farms" ON public.farms FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Owners insert farms" ON public.farms FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Owners update farms" ON public.farms FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Owners delete farms" ON public.farms FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);