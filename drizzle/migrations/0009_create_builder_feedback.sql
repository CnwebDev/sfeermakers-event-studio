CREATE TABLE public.builder_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL,
  page_path text NOT NULL,
  page_label text NOT NULL,
  section text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  CONSTRAINT builder_feedback_internal_page CHECK (page_path LIKE '/%' AND page_path NOT LIKE '//%'),
  CONSTRAINT builder_feedback_page_label_length CHECK (char_length(page_label) BETWEEN 1 AND 120),
  CONSTRAINT builder_feedback_section_length CHECK (char_length(section) <= 160),
  CONSTRAINT builder_feedback_message_length CHECK (char_length(message) <= 1000)
);

GRANT SELECT, INSERT ON public.builder_feedback TO authenticated;
GRANT ALL ON public.builder_feedback TO service_role;

ALTER TABLE public.builder_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read builder feedback"
ON public.builder_feedback
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Admins add builder feedback"
ON public.builder_feedback
FOR INSERT
TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  AND created_by = auth.uid()
);