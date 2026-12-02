CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Public sign-up is disabled; every account the owner adds becomes an admin.
CREATE OR REPLACE FUNCTION public.handle_new_admin_user()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT DO NOTHING;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_admin AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_admin_user();

CREATE TABLE public.form_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  list_key text NOT NULL CHECK (list_key IN ('event_types','services','guests','budgets','contact_prefs')),
  option_id text NOT NULL CHECK (char_length(option_id) BETWEEN 1 AND 80),
  label text NOT NULL CHECK (char_length(label) BETWEEN 1 AND 120),
  icon text,
  active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (list_key, option_id)
);
CREATE INDEX form_options_list_idx ON public.form_options (list_key, sort_order);
GRANT SELECT ON public.form_options TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.form_options TO authenticated;
GRANT ALL ON public.form_options TO service_role;
ALTER TABLE public.form_options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads active options" ON public.form_options FOR SELECT TO anon, authenticated USING (active OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins insert options" ON public.form_options FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update options" ON public.form_options FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete options" ON public.form_options FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.form_options (list_key, option_id, label, icon, sort_order) VALUES
('event_types','bruiloft','Bruiloft','rings',0),
('event_types','verjaardag','Verjaardagsfeest','cake',1),
('event_types','kinderfeest','Kinderfeest','party-popper',2),
('event_types','bedrijfsfeest','Bedrijfsfeest','briefcase',3),
('event_types','jubileum','Jubileum','toast',4),
('event_types','tuinfeest','Tuinfeest','tent',5),
('event_types','festival','Festival','firework',6),
('event_types','buurtfeest','Buurt- / straatfeest','bunting',7),
('event_types','foodtruckfestival','Foodtruck-event','foodtruck',8),
('event_types','opendag','Open dag','store',9),
('event_types','anders','Anders','sparkles',10),
('event_types','winkelcentrum','Winkelcentrum / winkelgebied','store',11),
('event_types','zorginstelling','Zorginstelling / activiteitenmiddag','heart-handshake',12),
('event_types','publieksevenement','Gemeente / publieksevenement','building',13),
('services','straattheater','Straattheater / typetjes','sparkles',0),
('services','ontvangst','Ontvangst- / entreeact','heart-handshake',1),
('services','thema','Seizoens- / thema-act','party-popper',2),
('services','interactie','Persoonlijk interactief entertainment','messages',3),
('services','maatwerk','Sfeeract op maat','wand',4),
('guests','Tot 25','Tot 25',NULL,0),
('guests','25–50','25–50',NULL,1),
('guests','50–100','50–100',NULL,2),
('guests','100–250','100–250',NULL,3),
('guests','250+','250+',NULL,4),
('guests','Nog onbekend','Nog onbekend',NULL,5),
('budgets','Tot €250','Tot €250',NULL,0),
('budgets','€250 – €500','€250 – €500',NULL,1),
('budgets','€500 – €1.000','€500 – €1.000',NULL,2),
('budgets','€1.000 – €2.500','€1.000 – €2.500',NULL,3),
('budgets','€2.500 – €5.000','€2.500 – €5.000',NULL,4),
('budgets','€5.000 – €10.000','€5.000 – €10.000',NULL,5),
('budgets','€10.000+','€10.000+',NULL,6),
('budgets','Nog geen idee','Nog geen idee',NULL,7),
('contact_prefs','WhatsApp','WhatsApp',NULL,0),
('contact_prefs','E-mail','E-mail',NULL,1),
('contact_prefs','Telefonisch','Telefonisch',NULL,2);

CREATE TABLE public.requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  flow text NOT NULL CHECK (flow IN ('wizard','compact')),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 200),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 320),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 50),
  details jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (pg_column_size(details) < 20000),
  status text NOT NULL DEFAULT 'nieuw' CHECK (status IN ('nieuw','in behandeling','afgerond'))
);
CREATE INDEX requests_created_idx ON public.requests (created_at DESC);
GRANT INSERT ON public.requests TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.requests TO authenticated;
GRANT ALL ON public.requests TO service_role;
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors submit requests" ON public.requests FOR INSERT TO anon, authenticated WITH CHECK (status = 'nieuw');
CREATE POLICY "Admins read requests" ON public.requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update requests" ON public.requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete requests" ON public.requests FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));