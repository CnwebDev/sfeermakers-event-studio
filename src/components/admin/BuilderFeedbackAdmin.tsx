import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, MessageSquareText, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  BUILDER_FEEDBACK_MESSAGE_MAX,
  BUILDER_FEEDBACK_PAGES,
  BUILDER_FEEDBACK_SECTION_MAX,
  prepareBuilderFeedback,
} from "@/lib/builder-feedback";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Feedback = Tables<"builder_feedback">;

export function BuilderFeedbackAdmin() {
  const queryClient = useQueryClient();
  const queryKey = ["admin", "builder-feedback"];
  const [pagePath, setPagePath] = useState<string>(BUILDER_FEEDBACK_PAGES[0].path);
  const [section, setSection] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const feedbackQuery = useQuery({
    queryKey,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("builder_feedback")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const addFeedback = useMutation({
    mutationFn: async () => {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData.user) throw new Error("Je sessie is verlopen. Log opnieuw in.");

      const prepared = prepareBuilderFeedback({ pagePath, section, message }, authData.user.id);
      if ("error" in prepared) throw new Error(prepared.error);

      const { error } = await supabase.from("builder_feedback").insert(prepared.data);
      if (error) throw new Error("Feedback versturen is niet gelukt. Probeer het opnieuw.");
    },
    onSuccess: async () => {
      setSection("");
      setMessage("");
      setSuccess(true);
      await queryClient.invalidateQueries({ queryKey });
    },
  });

  const selectedPage = BUILDER_FEEDBACK_PAGES.find((page) => page.path === pagePath) ?? BUILDER_FEEDBACK_PAGES[0];

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-card p-5 ring-1 ring-border sm:p-7">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <MessageSquareText className="size-6 shrink-0 text-violet" aria-hidden="true" />
            <h2 className="text-xl font-extrabold text-primary">Feedback voor de bouwer</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Kies waar je feedback over gaat. Een onderdeel en korte toelichting zijn optioneel; zo kun je ook snel alleen een pagina doorgeven.
          </p>
        </div>

        <form
          className="mt-6 space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSuccess(false);
            addFeedback.mutate();
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="builder-feedback-page">Pagina</Label>
              <div className="flex flex-col gap-2 sm:flex-row md:flex-col lg:flex-row">
                <select
                  id="builder-feedback-page"
                  className="min-h-11 min-w-0 flex-1 rounded-md border border-input bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={pagePath}
                  onChange={(event) => {
                    setPagePath(event.target.value);
                    setSuccess(false);
                  }}
                >
                  {BUILDER_FEEDBACK_PAGES.map((page) => (
                    <option key={page.path} value={page.path}>{page.label}</option>
                  ))}
                </select>
                <Button asChild variant="soft" className="shrink-0">
                  <a href={selectedPage.path} target="_blank" rel="noreferrer">
                    <ExternalLink /> Open pagina
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="builder-feedback-section">Onderdeel <span className="font-normal text-muted-foreground">(optioneel)</span></Label>
              <Input
                id="builder-feedback-section"
                value={section}
                maxLength={BUILDER_FEEDBACK_SECTION_MAX}
                placeholder="Bijvoorbeeld: een kaart of het formulier"
                onChange={(event) => {
                  setSection(event.target.value);
                  setSuccess(false);
                }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="builder-feedback-message">Korte feedback <span className="font-normal text-muted-foreground">(optioneel)</span></Label>
              <span className="text-xs text-muted-foreground">{message.length}/{BUILDER_FEEDBACK_MESSAGE_MAX}</span>
            </div>
            <Textarea
              id="builder-feedback-message"
              className="min-h-28 resize-y bg-card"
              value={message}
              maxLength={BUILDER_FEEDBACK_MESSAGE_MAX}
              placeholder="Wat wil je laten aanpassen of bespreken?"
              onChange={(event) => {
                setMessage(event.target.value);
                setSuccess(false);
              }}
            />
          </div>

          {addFeedback.error && (
            <p className="text-sm text-destructive" role="alert">
              {addFeedback.error.message || "Feedback versturen is niet gelukt. Probeer het opnieuw."}
            </p>
          )}
          {success && (
            <p className="rounded-xl bg-muted px-4 py-3 text-sm font-semibold text-primary" role="status">
              Je feedback is bevestigd en staat hieronder in het overzicht.
            </p>
          )}

          <Button type="submit" variant="brand" size="xl" className="w-full sm:w-auto" disabled={addFeedback.isPending}>
            <Send /> {addFeedback.isPending ? "Feedback bevestigen…" : "Feedback bevestigen"}
          </Button>
        </form>
      </section>

      <section aria-labelledby="builder-feedback-overview">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="builder-feedback-overview" className="text-xl font-extrabold text-primary">Alle feedback</h2>
          {feedbackQuery.data && (
            <p className="text-sm text-muted-foreground">
              {feedbackQuery.data.length === 1 ? "1 bericht" : `${feedbackQuery.data.length} berichten`}
            </p>
          )}
        </div>

        {feedbackQuery.isLoading ? (
          <p className="mt-4 text-muted-foreground">Feedback laden…</p>
        ) : feedbackQuery.error ? (
          <p className="mt-4 text-destructive" role="alert">Feedback kon niet worden geladen.</p>
        ) : !feedbackQuery.data?.length ? (
          <p className="mt-4 rounded-2xl bg-card p-5 text-muted-foreground ring-1 ring-border">
            Nog geen feedback achtergelaten.
          </p>
        ) : (
          <ol className="mt-4 space-y-4">
            {feedbackQuery.data.map((feedback: Feedback) => (
              <li key={feedback.id} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <a
                      href={feedback.page_path}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-violet underline underline-offset-4"
                    >
                      {feedback.page_label}<ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                    {feedback.section && <p className="mt-1 text-sm font-semibold text-primary">{feedback.section}</p>}
                  </div>
                  <time className="text-xs text-muted-foreground" dateTime={feedback.created_at}>
                    {new Date(feedback.created_at).toLocaleString("nl-NL")}
                  </time>
                </div>
                <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-foreground">
                  {feedback.message || "Geen aanvullende toelichting."}
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
