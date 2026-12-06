CREATE TABLE public.act_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.act_categories TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.act_categories TO authenticated;
GRANT ALL ON public.act_categories TO service_role;
ALTER TABLE public.act_categories ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.acts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  intro text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  image_alt text NOT NULL DEFAULT '',
  image_fit text NOT NULL DEFAULT 'cover' CHECK (image_fit IN ('cover', 'contain')),
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.acts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.acts TO authenticated;
GRANT ALL ON public.acts TO service_role;
ALTER TABLE public.acts ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.act_category_links (
  act_id uuid NOT NULL REFERENCES public.acts(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES public.act_categories(id) ON DELETE CASCADE,
  PRIMARY KEY (act_id, category_id)
);
GRANT SELECT ON public.act_category_links TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.act_category_links TO authenticated;
GRANT ALL ON public.act_category_links TO service_role;
ALTER TABLE public.act_category_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone reads active act categories" ON public.act_categories
  FOR SELECT TO anon, authenticated
  USING (active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert act categories" ON public.act_categories
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update act categories" ON public.act_categories
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete act categories" ON public.act_categories
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone reads active acts" ON public.acts
  FOR SELECT TO anon, authenticated
  USING (active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert acts" ON public.acts
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update acts" ON public.acts
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete acts" ON public.acts
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone reads public act category links" ON public.act_category_links
  FOR SELECT TO anon, authenticated
  USING (
    public.has_role(auth.uid(), 'admin') OR (
      EXISTS (SELECT 1 FROM public.acts a WHERE a.id = act_id AND a.active)
      AND EXISTS (SELECT 1 FROM public.act_categories c WHERE c.id = category_id AND c.active)
    )
  );
CREATE POLICY "Admins insert act category links" ON public.act_category_links
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update act category links" ON public.act_category_links
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete act category links" ON public.act_category_links
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));