CREATE OR REPLACE FUNCTION public.save_act_catalog_item(
  _slug text, _name text, _intro text, _image_url text, _image_alt text,
  _image_fit text, _active boolean, _category_ids uuid[], _act_id uuid DEFAULT NULL
) RETURNS uuid
LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE saved_id uuid;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Geen beheerrechten.' USING ERRCODE = '42501';
  END IF;
  IF length(trim(_name)) = 0 OR length(trim(_intro)) = 0 THEN
    RAISE EXCEPTION 'Vul een naam en korte beschrijving in.';
  END IF;
  IF COALESCE(cardinality(_category_ids), 0) = 0 THEN
    RAISE EXCEPTION 'Kies minimaal één categorie.';
  END IF;
  IF EXISTS (SELECT 1 FROM unnest(_category_ids) AS category_id WHERE category_id IS NULL OR NOT EXISTS (SELECT 1 FROM public.act_categories c WHERE c.id = category_id)) THEN
    RAISE EXCEPTION 'Een gekozen categorie bestaat niet meer.';
  END IF;
  IF _image_fit NOT IN ('cover', 'contain') THEN
    RAISE EXCEPTION 'Kies een geldige afbeeldingsweergave.';
  END IF;
  IF trim(_image_url) <> '' AND trim(_image_url) !~ '^https://[^[:space:]]+$' AND trim(_image_url) !~ '^storage:cards/[0-9a-f-]{36}\.(jpg|png|webp)$' THEN
    RAISE EXCEPTION 'Gebruik een veilige afbeeldingslink of upload een afbeelding.';
  END IF;
  IF _act_id IS NULL THEN
    IF _slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' THEN
      RAISE EXCEPTION 'Gebruik een naam met letters of cijfers.';
    END IF;
    INSERT INTO public.acts (slug, name, intro, image_url, image_alt, image_fit, active)
    VALUES (_slug, trim(_name), trim(_intro), trim(_image_url), trim(_image_alt), _image_fit, _active)
    RETURNING id INTO saved_id;
  ELSE
    UPDATE public.acts SET name = trim(_name), intro = trim(_intro), image_url = trim(_image_url), image_alt = trim(_image_alt), image_fit = _image_fit, active = _active
    WHERE id = _act_id RETURNING id INTO saved_id;
    IF saved_id IS NULL THEN RAISE EXCEPTION 'Deze act bestaat niet meer.'; END IF;
  END IF;
  DELETE FROM public.act_category_links WHERE act_id = saved_id;
  INSERT INTO public.act_category_links (act_id, category_id)
  SELECT saved_id, category_id FROM unnest(_category_ids) AS category_id GROUP BY category_id;
  RETURN saved_id;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.save_act_catalog_item(text, text, text, text, text, text, boolean, uuid[], uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_act_catalog_item(text, text, text, text, text, text, boolean, uuid[], uuid) TO authenticated;