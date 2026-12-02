import { useState } from "react";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { acts, actCategories, requestChoiceLabel } from "@/content/acts";
import { useFormOptions } from "@/hooks/use-form-options";
import { saveRequest } from "@/lib/save-request";
import { emptyRequest, validateRequest, type EntertainmentRequest } from "@/lib/request";
import { PartyConfetti } from "./PartyConfetti";

const fieldClass =
  "min-h-12 w-full min-w-0 rounded-lg border border-input bg-card px-3 py-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet aria-[invalid=true]:border-destructive";

export function RequestChoiceSelect({
  value,
  onChange,
  id = "request-choice",
  invalid = false,
}: {
  value: string;
  onChange: (value: string) => void;
  id?: string;
  invalid?: boolean;
}) {
  return (
    <select
      id={id}
      className={fieldClass}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-invalid={invalid}
    >
      <option value="">Kies een act, categorie of persoonlijke hulp</option>
      <option value="help">Help mij de juiste act kiezen</option>
      <option value="surprise">Verras me maar</option>
      <optgroup label="Categorieën">
        {actCategories.map((c) => (
          <option key={c.slug} value={`category:${c.slug}`}>
            {c.name}
          </option>
        ))}
      </optgroup>
      <optgroup label="Acts">
        {acts.map((a) => (
          <option key={a.slug} value={`act:${a.slug}`}>
            {a.name}
          </option>
        ))}
      </optgroup>
    </select>
  );
}

export function CompactRequestForm({
  initialState,
  business = false,
  onExpand,
}: {
  initialState?: EntertainmentRequest;
  business?: boolean;
  onExpand?: (s: EntertainmentRequest) => void;
}) {
  const [s, setS] = useState<EntertainmentRequest>(() => initialState ?? emptyRequest());
  const [errors, setErrors] = useState<Partial<Record<keyof EntertainmentRequest, string>>>({});
  const [done, setDone] = useState(false);
  const [celebration, setCelebration] = useState(0);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const { EVENT_TYPES } = useFormOptions();
  const set = <K extends keyof EntertainmentRequest>(key: K, value: EntertainmentRequest[K]) => {
    setS((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };
  const error = (key: keyof EntertainmentRequest) =>
    errors[key] && (
      <p className="mt-2 text-sm text-destructive" role="alert">
        {errors[key]}
      </p>
    );
  if (done)
    return (
      <div className="relative text-center" aria-live="polite">
        <PartyConfetti key={celebration} burst />
        <Check className="mx-auto h-12 w-12 text-violet" />
        <h3 className="mt-4 text-2xl font-bold text-primary">
          Jouw entertainmentaanvraag staat klaar
        </h3>
        <p className="mt-3 text-muted-foreground">
          Je aanvraag is ontvangen. We nemen persoonlijk contact met je op.
        </p>
        <dl className="mt-6 grid gap-3 text-left sm:grid-cols-2">
          {[
            ["Act of categorie", requestChoiceLabel(s.choice)],
            ["Evenement", EVENT_TYPES.find((e) => e.id === s.event)?.label ?? ""],
            ["Datum", s.dateUnknown ? "Nog niet bekend" : s.date || "Niet ingevuld"],
            ["Plaats", s.place || "Niet ingevuld"],
            ["Wensen", s.notes || "Geen aanvullende wensen"],
            ...(business ? [["Organisatie", s.company || "Niet ingevuld"]] : []),
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-muted p-4">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            variant="brand"
            onClick={() => {
              setS(emptyRequest());
              setDone(false);
            }}
          >
            <RotateCcw />
            Opnieuw beginnen
          </Button>
        </div>
      </div>
    );
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (sending) return;
        const result = validateRequest(s, EVENT_TYPES.map((o) => o.id));
        setErrors(result);
        if (Object.keys(result).length) return;
        setSending(true);
        setSendError("");
        try {
          await saveRequest({
            flow: "compact",
            name: s.name,
            email: s.email,
            phone: s.phone,
            details: {
              Aanvraagtype: business ? "Zakelijk" : "Act",
              "Act of categorie": requestChoiceLabel(s.choice),
              Evenement: EVENT_TYPES.find((o) => o.id === s.event)?.label ?? s.event,
              Datum: s.dateUnknown ? "Nog niet bekend" : s.date || "Niet ingevuld",
              Plaats: s.place || "Niet ingevuld",
              Wensen: s.notes || "Geen",
              ...(business ? { Organisatie: s.company || "Niet ingevuld" } : {}),
            },
          });
        } catch (err) {
          setSendError(err instanceof Error ? err.message : "Versturen mislukt.");
          setSending(false);
          return;
        }
        setSending(false);
        setCelebration((n) => n + 1);
        setDone(true);
        window.__lovableEvents?.track?.("project.request_completed", {
          flow: business ? "business" : "act",
          sent: true,
        });
      }}
    >
      <h3 className="text-2xl font-bold text-primary">
        {business ? "Entertainment voor jouw organisatie" : "Welk entertainment zoek je?"}
      </h3>
      <div className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="request-choice" className="mb-2 block font-semibold">
            Act of categorie *
          </label>
          <RequestChoiceSelect
            value={s.choice}
            onChange={(v) => set("choice", v)}
            invalid={!!errors.choice}
          />
          {error("choice")}
        </div>
        <div>
          <label htmlFor="request-event" className="mb-2 block font-semibold">
            Type evenement *
          </label>
          <select
            id="request-event"
            className={fieldClass}
            value={s.event}
            onChange={(e) => set("event", e.target.value)}
            aria-invalid={!!errors.event}
          >
            <option value="">Kies een evenement</option>
            {EVENT_TYPES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          {error("event")}
        </div>
        <div>
          <label htmlFor="request-place" className="mb-2 block font-semibold">
            Plaats van het evenement
          </label>
          <input
            id="request-place"
            className={fieldClass}
            value={s.place}
            onChange={(e) => set("place", e.target.value)}
            autoComplete="address-level2"
            placeholder="Plaats in Nederland"
          />
        </div>
        <div>
          <label htmlFor="request-date" className="mb-2 block font-semibold">
            Gewenste datum
          </label>
          <input
            id="request-date"
            type="date"
            className={fieldClass}
            value={s.date}
            onChange={(e) => set("date", e.target.value)}
            disabled={s.dateUnknown}
          />
          <label className="mt-2 flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={s.dateUnknown}
              onChange={(e) => {
                set("dateUnknown", e.target.checked);
                if (e.target.checked) set("date", "");
              }}
              className="h-5 w-5 accent-violet"
            />
            Datum nog niet bekend
          </label>
        </div>
        {business && (
          <div>
            <label htmlFor="request-company" className="mb-2 block font-semibold">
              Organisatie
            </label>
            <input
              id="request-company"
              className={fieldClass}
              value={s.company}
              onChange={(e) => set("company", e.target.value)}
              autoComplete="organization"
            />
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="request-notes" className="mb-2 block font-semibold">
            Aanvullende wensen
          </label>
          <textarea
            id="request-notes"
            rows={3}
            className={fieldClass}
            value={s.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder={
              business
                ? "Doelgroep, programma en de rol van het entertainment"
                : "Publiek, locatie en de sfeer die je voor ogen hebt"
            }
          />
        </div>
        <div>
          <label htmlFor="request-name" className="mb-2 block font-semibold">
            Naam *
          </label>
          <input
            id="request-name"
            className={fieldClass}
            value={s.name}
            onChange={(e) => set("name", e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor="request-email" className="mb-2 block font-semibold">
            E-mailadres *
          </label>
          <input
            id="request-email"
            type="email"
            className={fieldClass}
            value={s.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="request-phone" className="mb-2 block font-semibold">
            Telefoonnummer{" "}
            <span className="text-sm font-normal text-muted-foreground">(optioneel)</span>
          </label>
          <input
            id="request-phone"
            type="tel"
            className={fieldClass}
            value={s.phone}
            onChange={(e) => set("phone", e.target.value)}
            autoComplete="tel"
          />
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {onExpand && (
          <Button
            variant="link"
            type="button"
            className="h-auto whitespace-normal"
            onClick={() => onExpand(s)}
          >
            Stel jouw entertainment samen
          </Button>
        )}
        <Button variant="gold" size="xl" type="submit" disabled={sending}>
          {sending ? "Bezig met versturen…" : "Verstuur mijn aanvraag"} <ArrowRight />
        </Button>
      </div>
      {sendError && (
        <p className="mt-4 text-sm text-destructive" role="alert">
          {sendError}
        </p>
      )}
    </form>
  );
}
