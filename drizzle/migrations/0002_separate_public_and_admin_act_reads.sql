DROP POLICY "Anyone reads active act categories" ON public.act_categories;
CREATE POLICY "Public reads active act categories" ON public.act_categories
  FOR SELECT TO anon, authenticated USING (active);
CREATE POLICY "Admins read all act categories" ON public.act_categories
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY "Anyone reads active acts" ON public.acts;
CREATE POLICY "Public reads active acts" ON public.acts
  FOR SELECT TO anon, authenticated USING (active);
CREATE POLICY "Admins read all acts" ON public.acts
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY "Anyone reads public act category links" ON public.act_category_links;
CREATE POLICY "Public reads active act category links" ON public.act_category_links
  FOR SELECT TO anon, authenticated
  USING (
    EXISTS (SELECT 1 FROM public.acts a WHERE a.id = act_id AND a.active)
    AND EXISTS (SELECT 1 FROM public.act_categories c WHERE c.id = category_id AND c.active)
  );
CREATE POLICY "Admins read all act category links" ON public.act_category_links
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));