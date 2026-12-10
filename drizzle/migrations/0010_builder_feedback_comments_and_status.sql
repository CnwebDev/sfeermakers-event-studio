CREATE TYPE public.builder_feedback_status AS ENUM ('open', 'gezien', 'gepland', 'klaar');
--> statement-breakpoint
ALTER TABLE public.builder_feedback
  ADD COLUMN status public.builder_feedback_status NOT NULL DEFAULT 'open';
--> statement-breakpoint
REVOKE UPDATE ON public.builder_feedback FROM PUBLIC, anon, authenticated;
--> statement-breakpoint
GRANT UPDATE (status) ON public.builder_feedback TO authenticated;
--> statement-breakpoint
CREATE POLICY "Admins update builder feedback status"
ON public.builder_feedback
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));
--> statement-breakpoint
CREATE TABLE public.builder_feedback_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  feedback_id uuid NOT NULL REFERENCES public.builder_feedback(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid NOT NULL DEFAULT auth.uid(),
  message text NOT NULL,
  CONSTRAINT builder_feedback_comment_message_length CHECK (
    char_length(message) <= 1000 AND message ~ '[^[:space:]]'
  )
);
--> statement-breakpoint
CREATE INDEX builder_feedback_comments_thread_idx
  ON public.builder_feedback_comments (feedback_id, created_at, id);
--> statement-breakpoint
ALTER TABLE public.builder_feedback_comments ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
REVOKE ALL ON public.builder_feedback_comments FROM PUBLIC, anon, authenticated;
--> statement-breakpoint
GRANT SELECT, INSERT (feedback_id, message) ON public.builder_feedback_comments TO authenticated;
--> statement-breakpoint
GRANT ALL ON public.builder_feedback_comments TO service_role;
--> statement-breakpoint
CREATE POLICY "Admins read builder feedback comments"
ON public.builder_feedback_comments
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));
--> statement-breakpoint
CREATE POLICY "Admins add builder feedback comments"
ON public.builder_feedback_comments
FOR INSERT
TO authenticated
WITH CHECK (
  public.has_role(auth.uid(), 'admin'::public.app_role)
  AND created_by = auth.uid()
);
