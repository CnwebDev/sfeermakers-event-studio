CREATE TABLE public.homepage_cards (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 slug text NOT NULL UNIQUE,
 title text NOT NULL,
 description text NOT NULL DEFAULT '',
 image_url text NOT NULL DEFAULT '',
 image_alt text NOT NULL DEFAULT '',
 icon text NOT NULL DEFAULT 'sparkles',
 active boolean NOT NULL DEFAULT true,
 sort_order integer NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.homepage_cards TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.homepage_cards TO authenticated;
GRANT ALL ON public.homepage_cards TO service_role;
ALTER TABLE public.homepage_cards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads visible homepage cards" ON public.homepage_cards FOR SELECT TO anon, authenticated USING (active);
CREATE POLICY "Admins manage homepage cards" ON public.homepage_cards FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.homepage_cards (slug,title,description,image_alt,icon,sort_order) VALUES
('bruiloften','Bruiloften','Een vrolijke ontvangst of fotoact als aanvulling op jouw trouwfeest.','Sfeerimpressie van een feestelijke bruiloft met warme verlichting','rings',0),
('feesten-partijen','Feesten & partijen','Een komisch typetje en persoonlijke interactie voor jouw verjaardag of tuinfeest.','Sfeerimpressie van een gezellig verjaardagsfeest','toast',1),
('bedrijfsevenementen','Bedrijfsevenementen','Een ontvangst met humor voor jouw personeelsborrel, bedrijfsfeest of open dag.','Sfeerimpressie van een theatrale ontvangst op een informele bedrijfsborrel','building',2),
('foodtruck-events','Foodtruck-events','Interactief entertainment tussen bezoekers van jouw foodtruck-event.','Sfeerimpressie van een foodtruck op een gezellig buurtfeest','foodtruck',3),
('festivals-straattheater','Festivals & straattheater','Karaktervolle acts en verrassende ontmoetingen tussen festivalbezoekers.','Sfeerimpressie van interactief straattheater op een Nederlandse markt','firework',4),
('maatwerk','Maatwerk & bijzondere evenementen','Een bijzonder personage of verrassende invulling bij jouw thema of eigen idee.','Sfeerimpressie van een theatrale verrassing achter paarse gordijnen','wand',5),
('goochelaar-kinderfeest','Goochelaar op een kinderfeest','Vrolijke trucs en verwonderde gezichten: een beetje magie voor jouw kinderfeestje.','Sfeerimpressie van een goochelaar op een kinderfeest','wand',6),
('kinderclown','Kinderclown','Ballonfiguren, een vrolijk personage en persoonlijke interactie met kinderen.','Sfeerimpressie van een kinderclown met ballonnen','party-popper',7);
CREATE POLICY "Admins upload homepage images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'homepage-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins read homepage uploads" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'homepage-images' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete homepage uploads" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'homepage-images' AND public.has_role(auth.uid(), 'admin'));