import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { nl } from "date-fns/locale";
import {
  ArrowLeft,
  ArrowRight,
  CalendarIcon,
  Check,
  Pencil,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { Icon } from "./data";
import { useFormOptions } from "@/hooks/use-form-options";
import { saveRequest } from "@/lib/save-request";
import { FireworkIcon } from "./brand-icons";
import { PartyConfetti } from "./PartyConfetti";
import { CompactRequestForm, RequestChoiceSelect } from "./CompactRequestForm";
import { emptyRequest } from "@/lib/request";
import { requestChoiceLabel } from "@/content/acts";

export type Errs = {
  events?: string;
  name?: string;
  email?: string;
  [k: string]: string | undefined;
};

export type FormState = {
  events: string[];
  services: string[];
  unsure: boolean;
  date?: Date | undefined;
  dateUnknown: boolean;
  place: string;
  guests: string;
  budget: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
  contactPref: string;
};

export const emptyForm = (): FormState => ({
  events: [],
  services: [],
  unsure: false,
  dateUnknown: false,
  place: "",
  guests: "",
  budget: "",
  notes: "",
  name: "",
  email: "",
  phone: "",
  contactPref: "",
});

export const STEP_LABELS = ["Evenement", "Entertainment", "Details", "Budget", "Contact"];

export function validateStep(step: number, s: FormState): Errs {
  const e: Errs = {};
  if (step === 0 && s.events.length === 0)
    e.events = "Kies minimaal één type evenement om verder te gaan.";
  if (step === 4) {
    if (!s.name.trim()) e.name = "Vul je naam in, dan weten we hoe we je mogen aanspreken.";
    if (!s.email.trim()) e.email = "Vul je e-mailadres in.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim()))
      e.email = "Dit e-mailadres lijkt niet te kloppen.";
  }
  return e;
}

export function FormProgress({ step }: { step: number }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-display font-bold text-primary">Stap {step + 1} van 5</span>
        <span className="text-muted-foreground">{STEP_LABELS[step]}</span>
      </div>
      <div
        className="mt-3 grid grid-cols-5 gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={5}
        aria-valuenow={step + 1}
        aria-label="Voortgang formulier"
      >
        {STEP_LABELS.map((l, i) => (
          <span
            key={l}
            className={`h-1.5 rounded-full transition-colors duration-500 ${i <= step ? "bg-gradient-gold" : "bg-muted"}`}
          />
        ))}
      </div>
    </div>
  );
}

export function FormOptionCard({
  label,
  icon: I,
  selected,
  onToggle,
  compact,
  role = "checkbox",
}: {
  label: string;
  icon?: Icon;
  selected: boolean;
  onToggle: () => void;
  compact?: boolean;
  role?: "checkbox" | "radio";
}) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={selected}
      onClick={onToggle}
      className={`relative flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 ${
        compact ? "" : "sm:min-h-28 sm:flex-col sm:items-start sm:justify-between sm:p-4"
      } ${selected ? "border-violet bg-accent shadow-soft" : "border-border bg-card hover:border-violet/50 hover:bg-muted"}`}
    >
      {I && (
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors [&_svg]:h-5 [&_svg]:w-5 ${selected ? "bg-primary text-gold" : "bg-muted text-primary"}`}
        >
          <I />
        </span>
      )}
      <span className="pr-7 font-display text-sm font-semibold leading-snug text-foreground">
        {label}
      </span>
      <span
        className={`absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full border-2 transition-all ${selected ? "border-violet bg-violet text-primary-foreground" : "border-input bg-card"}`}
      >
        {selected && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </span>
    </button>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 flex items-baseline justify-between font-display text-sm font-semibold text-foreground"
      >
        {label}{" "}
        {optional ? (
          <span className="text-xs font-normal text-muted-foreground">optioneel</span>
        ) : (
          <span className="text-xs font-normal text-muted-foreground">verplicht</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-2 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls =
  "h-13 w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-violet focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet/15 aria-[invalid=true]:border-destructive";

const toggle = (list: string[], id: string) =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
const labelOf = (opts: { id: string; label: string }[], ids: string[]) =>
  ids
    .map((i) => opts.find((o) => o.id === i)?.label)
    .filter(Boolean)
    .join(", ");

export function MultiStepForm({
  preset,
  variant = "section",
}: {
  variant?: "section" | "modal";
  preset: {
    events: string[];
    nonce: number;
    services?: string[];
    notes?: string;
    request?: "act" | "business" | "event";
    choice?: string;
    reset?: boolean;
  };
}) {
  const [step, setStep] = useState(0);
  const [s, setS] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Errs>({});
  const [done, setDone] = useState(false);
  const [celebration, setCelebration] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const [presetLabel, setPresetLabel] = useState("");
  const [compact, setCompact] = useState(true);
  const [choice, setChoice] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const { BUDGETS, CONTACT_PREFS, EVENT_TYPES, GUESTS, SERVICES_NEEDED } = useFormOptions();

  useEffect(() => {
    if (preset.nonce === 0) return;
    setCompact(preset.request === "act" || preset.request === "business");
    setChoice(preset.choice ?? "");
    setS((p) => ({
      ...(preset.reset ? emptyForm() : p),
      events: Array.from(new Set([...(preset.reset ? [] : p.events), ...preset.events])),
      services: Array.from(new Set([...(preset.reset ? [] : p.services), ...(preset.services ?? [])])),
      notes: preset.reset ? (preset.notes ?? "") : preset.notes ? [p.notes, preset.notes].filter(Boolean).join("\n") : p.notes,
    }));
    const labels = [
      ...(preset.services ?? []).map((i) => SERVICES_NEEDED.find((o) => o.id === i)?.label),
      ...preset.events.map((i) => EVENT_TYPES.find((o) => o.id === i)?.label),
    ].filter(Boolean);
    setPresetLabel(labels.join(" · "));
    setStep(0);
    setDone(false);
    setErrors({});
  }, [preset]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, done]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setS((p) => ({ ...p, [k]: v }));
    if (errors[k as string])
      setErrors((e) => {
        const n = { ...e };
        delete n[k as string];
        return n;
      });
  };

  const next = () => {
    const e = validateStep(step, s);
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;
    if (step === 4) {
      if (sending) return;
      setSending(true);
      setSendError("");
      saveRequest({
        flow: "wizard",
        name: s.name,
        email: s.email,
        phone: s.phone,
        details: Object.fromEntries(summary.map((r) => [r.label, r.value])),
      })
        .then(() => {
          setDone(true);
          window.__lovableEvents?.track?.("project.request_completed", { flow: "full", sent: true });
        })
        .catch((err: unknown) =>
          setSendError(err instanceof Error ? err.message : "Versturen mislukt."),
        )
        .finally(() => setSending(false));
    } else {
      setCelebration((n) => n + 1);
      setStep(step + 1);
    }
  };
  const back = () => {
    setErrors({});
    setStep(Math.max(0, step - 1));
  };
  const goTo = (i: number) => {
    setErrors({});
    setStep(i);
  };
  const reset = () => {
    setPresetLabel("");
    setChoice("");
    setS(emptyForm());
    setStep(0);
    setDone(false);
    setErrors({});
  };

  const summary: { label: string; value: string; step: number }[] = [
    ...(choice
      ? [{ label: "Gewenste act of categorie", value: requestChoiceLabel(choice), step: 1 }]
      : []),
    {
      label: "Evenementtype",
      value: labelOf(EVENT_TYPES, s.events) || "Nog niet gekozen",
      step: 0,
    },
    {
      label: "Gewenst entertainment",
      value: s.unsure
        ? "Ik weet het nog niet, denk met mij mee" +
          (s.services.length ? ` · ${labelOf(SERVICES_NEEDED, s.services)}` : "")
        : labelOf(SERVICES_NEEDED, s.services) || "Geen voorkeur",
      step: 1,
    },
    {
      label: "Datum",
      value: s.dateUnknown
        ? "Nog niet bekend"
        : s.date
          ? format(s.date, "d MMMM yyyy", { locale: nl })
          : "Niet ingevuld",
      step: 2,
    },
    { label: "Locatie", value: s.place || "Niet ingevuld", step: 2 },
    { label: "Aantal gasten", value: s.guests || "Niet ingevuld", step: 2 },
    { label: "Budget", value: s.budget || "Niet ingevuld", step: 3 },
    { label: "Opmerkingen", value: s.notes || "Geen", step: 3 },
    { label: "Contactvoorkeur", value: s.contactPref || "Geen voorkeur", step: 4 },
  ];

  return (
    <section
      {...(variant === "section" ? { id: "aanvraag" } : {})}
      className={
        variant === "modal"
          ? ""
          : "bg-gradient-to-b from-cream to-background py-20 sm:py-28"
      }
    >
      <div className={variant === "modal" ? "" : "mx-auto max-w-4xl px-4 sm:px-6"}>
        <div className={`mx-auto max-w-2xl text-center ${variant === "modal" ? "mb-6 pr-8" : "mb-10"}`}>
          <p className="eyebrow text-violet">Vrijblijvend aanvragen</p>
          <h2
            className={`mt-3 font-extrabold leading-tight text-primary ${variant === "modal" ? "text-2xl sm:text-4xl" : "text-3xl sm:text-5xl"}`}
          >
            {compact ? "Vraag vrijblijvend een sfeeract aan" : "Stel jouw entertainment samen"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {compact
              ? "Vertel ons welke act je zoekt, waar je evenement plaatsvindt en wanneer. Wij denken met je mee over de mogelijkheden."
              : "Vertel welke sfeeracts en interactie bij jouw feest passen. We stemmen het entertainment persoonlijk op maat af."}
          </p>
        </div>

        <div
          ref={topRef}
          className={
            variant === "modal"
              ? "relative scroll-mt-4"
              : "relative scroll-mt-24 rounded-[2rem] bg-card p-5 shadow-card ring-1 ring-border sm:p-10"
          }
        >
          {compact ? (
            <CompactRequestForm
              key={`${preset.nonce}:${choice}`}
              business={preset.request === "business"}
              initialState={{
                ...emptyRequest(choice),
                event: s.events[0] ?? "",
                name: s.name,
                email: s.email,
                phone: s.phone,
                place: s.place,
                notes: s.notes,
                dateUnknown: s.dateUnknown,
                date: s.date ? format(s.date, "yyyy-MM-dd") : "",
              }}
              onExpand={(values) => {
                setChoice(values.choice);
                setS((p) => ({
                  ...p,
                  events: values.event ? [values.event] : p.events,
                  name: values.name,
                  email: values.email,
                  phone: values.phone,
                  place: values.place,
                  notes: values.notes,
                  dateUnknown: values.dateUnknown,
                  ...(values.date
                    ? { date: new Date(`${values.date}T12:00:00`) }
                    : { date: undefined }),
                }));
                setCompact(false);
              }}
            />
          ) : (
            <>
              <Button
                variant="link"
                className="mb-6 h-auto whitespace-normal p-0"
                onClick={() => setCompact(true)}
              >
                Alleen een act aanvragen
              </Button>
              {celebration > 0 && <PartyConfetti key={celebration} burst />}
              {done ? (
                <div className="animate-rise text-center" aria-live="polite">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-night text-gold ring-4 ring-gold/30">
                    <FireworkIcon className="h-10 w-10" />
                  </span>
                  <h3 className="mt-6 text-3xl font-extrabold text-primary">
                    Bedankt{s.name ? `, ${s.name.split(" ")[0]}` : ""}! Je evenement is
                    samengesteld.
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
                    Je aanvraag is ontvangen. We nemen persoonlijk contact met je op. Hieronder zie je wat je hebt doorgegeven.
                  </p>
                  <dl className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
                    {summary.map((r) => (
                      <div key={r.label} className="rounded-2xl bg-muted p-4">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {r.label}
                        </dt>
                        <dd className="mt-1 break-words font-medium text-foreground">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <Button variant="brand" size="xl" className="mt-8" onClick={reset}>
                    <RotateCcw /> Opnieuw beginnen
                  </Button>
                </div>
              ) : (
                <>
                  {presetLabel && step === 0 && (
                    <p
                      className="mb-6 flex items-start gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-primary"
                      aria-live="polite"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet" strokeWidth={3} />
                      <span>
                        We hebben <strong>{presetLabel}</strong> alvast voor je klaargezet. Pas het
                        gerust aan.
                      </span>
                    </p>
                  )}
                  <FormProgress step={step} />
                  <div key={step} className="mt-8 animate-rise">
                    {step === 0 && (
                      <fieldset>
                        <legend
                          className="text-2xl font-bold text-primary sm:text-3xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          Wat ga je organiseren?
                        </legend>
                        <p className="mt-2 text-muted-foreground">Meerdere keuzes zijn mogelijk.</p>
                        <div
                          className="mt-6 grid gap-3 sm:grid-cols-3"
                          aria-describedby={errors.events ? "events-err" : undefined}
                        >
                          {EVENT_TYPES.map((o) => (
                            <FormOptionCard
                              key={o.id}
                              label={o.label}
                              icon={o.icon}
                              selected={s.events.includes(o.id)}
                              onToggle={() => set("events", toggle(s.events, o.id))}
                            />
                          ))}
                        </div>
                        {errors.events && (
                          <p
                            id="events-err"
                            role="alert"
                            className="mt-4 text-sm font-medium text-destructive"
                          >
                            {errors.events}
                          </p>
                        )}
                      </fieldset>
                    )}

                    {step === 1 && (
                      <fieldset>
                        <legend
                          className="text-2xl font-bold text-primary sm:text-3xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          Welk entertainment spreekt je aan?
                        </legend>
                        <p className="mt-2 text-muted-foreground">
                          Kies alles wat je aanspreekt. Je mag deze stap ook overslaan.
                        </p>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          <FormOptionCard
                            compact
                            label="Ik weet het nog niet, denk met mij mee"
                            icon={Sparkles}
                            selected={s.unsure}
                            onToggle={() => set("unsure", !s.unsure)}
                          />
                          <FormOptionCard
                            compact
                            label="Verras me maar"
                            icon={Sparkles}
                            selected={choice === "surprise"}
                            onToggle={() => setChoice(choice === "surprise" ? "" : "surprise")}
                          />
                        </div>
                        <div className="mt-3 grid gap-3 sm:grid-cols-3">
                          {SERVICES_NEEDED.map((o) => (
                            <FormOptionCard
                              key={o.id}
                              label={o.label}
                              icon={o.icon}
                              selected={s.services.includes(o.id)}
                              onToggle={() => set("services", toggle(s.services, o.id))}
                            />
                          ))}
                        </div>
                        <div className="mt-6">
                          <label htmlFor="full-request-choice" className="mb-2 block font-semibold">
                            Specifieke act of categorie
                          </label>
                          <RequestChoiceSelect
                            id="full-request-choice"
                            value={choice}
                            onChange={setChoice}
                          />
                        </div>
                      </fieldset>
                    )}

                    {step === 2 && (
                      <div>
                        <h3 className="text-2xl font-bold text-primary sm:text-3xl">
                          Wanneer en waar vindt het plaats?
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                          Nog niet alles bekend? Geen probleem, alle velden zijn optioneel.
                        </p>
                        <div className="mt-6 grid gap-6 sm:grid-cols-2">
                          <div>
                            <span className="mb-2 flex items-baseline justify-between font-display text-sm font-semibold">
                              Gewenste datum{" "}
                              <span className="text-xs font-normal text-muted-foreground">
                                optioneel
                              </span>
                            </span>
                            <Popover>
                              <PopoverTrigger asChild>
                                <button
                                  type="button"
                                  disabled={s.dateUnknown}
                                  className={`${inputCls} flex items-center gap-3 text-left disabled:opacity-50 ${s.date ? "" : "text-muted-foreground"}`}
                                >
                                  <CalendarIcon className="h-5 w-5 text-violet" />
                                  {s.date
                                    ? format(s.date, "EEEE d MMMM yyyy", { locale: nl })
                                    : "Kies een datum"}
                                </button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  locale={nl}
                                  selected={s.date}
                                  onSelect={(d) => set("date", d)}
                                  disabled={{ before: new Date() }}
                                  initialFocus
                                  className="pointer-events-auto p-3"
                                />
                              </PopoverContent>
                            </Popover>
                            <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                              <input
                                type="checkbox"
                                checked={s.dateUnknown}
                                onChange={(e) => {
                                  set("dateUnknown", e.target.checked);
                                  if (e.target.checked) set("date", undefined);
                                }}
                                className="h-5 w-5 accent-violet"
                              />
                              Datum nog niet bekend
                            </label>
                          </div>
                          <Field id="place" label="Plaats / regio" optional>
                            <input
                              id="place"
                              className={inputCls}
                              value={s.place}
                              onChange={(e) => set("place", e.target.value)}
                              placeholder="Plaats in Nederland"
                              autoComplete="address-level2"
                            />
                          </Field>
                        </div>
                        <fieldset className="mt-6">
                          <legend className="mb-3 font-display text-sm font-semibold">
                            Aantal gasten
                          </legend>
                          <div role="radiogroup" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {GUESTS.map((g) => (
                              <FormOptionCard
                                key={g}
                                compact
                                role="radio"
                                label={g}
                                selected={s.guests === g}
                                onToggle={() => set("guests", s.guests === g ? "" : g)}
                              />
                            ))}
                          </div>
                        </fieldset>
                      </div>
                    )}

                    {step === 3 && (
                      <div>
                        <h3 className="text-2xl font-bold text-primary sm:text-3xl">
                          Wat heb je ongeveer in gedachten?
                        </h3>
                        <p className="mt-2 text-muted-foreground">
                          Een indicatie helpt ons om een passend voorstel te maken.
                        </p>
                        <div
                          role="radiogroup"
                          aria-label="Budget"
                          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
                        >
                          {BUDGETS.map((b) => (
                            <FormOptionCard
                              key={b}
                              compact
                              role="radio"
                              label={b}
                              selected={s.budget === b}
                              onToggle={() => set("budget", s.budget === b ? "" : b)}
                            />
                          ))}
                        </div>
                        <div className="mt-6">
                          <Field id="notes" label="Vertel ons over jouw ideale evenement" optional>
                            <textarea
                              id="notes"
                              rows={5}
                              className={`${inputCls} h-auto resize-y`}
                              value={s.notes}
                              onChange={(e) => set("notes", e.target.value)}
                              placeholder="Heb je speciale ideeën, wensen of vragen? Vertel het ons!"
                            />
                          </Field>
                        </div>
                      </div>
                    )}

                    {step === 4 && (
                      <div>
                        <h3 className="text-2xl font-bold text-primary sm:text-3xl">
                          Bijna klaar! Waar kunnen we je bereiken?
                        </h3>
                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                          <Field id="name" label="Naam" error={errors.name}>
                            <input
                              id="name"
                              className={inputCls}
                              value={s.name}
                              onChange={(e) => set("name", e.target.value)}
                              autoComplete="name"
                              aria-invalid={!!errors.name}
                              aria-describedby={errors.name ? "name-err" : undefined}
                            />
                          </Field>
                          <Field id="email" label="E-mailadres" error={errors.email}>
                            <input
                              id="email"
                              type="email"
                              inputMode="email"
                              className={inputCls}
                              value={s.email}
                              onChange={(e) => set("email", e.target.value)}
                              autoComplete="email"
                              aria-invalid={!!errors.email}
                              aria-describedby={errors.email ? "email-err" : undefined}
                            />
                          </Field>
                          <Field id="phone" label="Telefoonnummer" optional>
                            <input
                              id="phone"
                              type="tel"
                              inputMode="tel"
                              className={inputCls}
                              value={s.phone}
                              onChange={(e) => set("phone", e.target.value)}
                              autoComplete="tel"
                            />
                          </Field>
                        </div>
                        <fieldset className="mt-6">
                          <legend className="mb-3 flex w-full items-baseline justify-between font-display text-sm font-semibold">
                            Hoe mogen we contact opnemen?{" "}
                            <span className="text-xs font-normal text-muted-foreground">
                              optioneel
                            </span>
                          </legend>
                          <div
                            role="radiogroup"
                            aria-label="Contactvoorkeur"
                            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
                          >
                            {CONTACT_PREFS.map((c) => (
                              <FormOptionCard
                                key={c}
                                compact
                                role="radio"
                                label={c}
                                selected={s.contactPref === c}
                                onToggle={() => set("contactPref", s.contactPref === c ? "" : c)}
                              />
                            ))}
                          </div>
                        </fieldset>
                        <div className="mt-8 rounded-2xl bg-muted p-4 sm:p-6">
                          <h4 className="font-display font-bold text-primary">Jouw keuzes</h4>
                          <dl className="mt-3 divide-y divide-border">
                            {summary.map((r) => (
                              <div key={r.label} className="flex items-start gap-3 py-3">
                                <div className="min-w-0 flex-1">
                                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    {r.label}
                                  </dt>
                                  <dd className="mt-0.5 break-words text-sm text-foreground">
                                    {r.value}
                                  </dd>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => goTo(r.step)}
                                  className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full px-3 text-sm font-semibold text-violet hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
                                >
                                  <Pencil className="h-3.5 w-3.5" /> Wijzig
                                  <span className="sr-only"> {r.label}</span>
                                </button>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </div>
                    )}
                  </div>

                  {sendError && (
                    <p className="mt-6 text-sm text-destructive" role="alert">
                      {sendError}
                    </p>
                  )}
                  <div className="mt-10 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                    {step > 0 ? (
                      <Button variant="soft" size="xl" onClick={back}>
                        <ArrowLeft /> Vorige
                      </Button>
                    ) : (
                      <span />
                    )}
                    <div className="flex flex-col-reverse gap-3 sm:flex-row">
                      {step === 1 && s.services.length === 0 && !s.unsure && (
                        <Button variant="ghost" size="xl" className="rounded-full" onClick={next}>
                          Overslaan
                        </Button>
                      )}
                      <Button
                        variant={step === 4 ? "gold" : "brand"}
                        size="xl"
                        onClick={next}
                        disabled={sending}
                      >
                        {step === 4
                          ? sending
                            ? "Bezig met versturen…"
                            : "Rond mijn aanvraag af"
                          : "Volgende stap"}{" "}
                        <ArrowRight />
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
