import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, LogOut, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IconPicker } from "@/components/admin/IconPicker";
import { HomepageCardsAdmin } from "@/components/admin/HomepageCardsAdmin";
import { formOptionsQueryKey } from "@/hooks/use-form-options";
import { ActCatalogAdmin } from "@/components/admin/ActCatalogAdmin";
import { BuilderFeedbackAdmin } from "@/components/admin/BuilderFeedbackAdmin";

type Req = Tables<"requests">;
type Opt = Tables<"form_options">;

const LISTS: { key: string; title: string; icons: boolean }[] = [
  { key: "event_types", title: "Evenementtypes", icons: true },
  { key: "services", title: "Gewenst entertainment", icons: true },
  { key: "guests", title: "Aantal gasten", icons: false },
  { key: "budgets", title: "Budgetten", icons: false },
  { key: "contact_prefs", title: "Contactvoorkeur", icons: false },
];
const STATUSES = ["nieuw", "in behandeling", "afgerond"];

export function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const role = useQuery({
    queryKey: ["admin", "is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
      return data === true;
    },
  });

  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  return (
    <main className="min-h-screen bg-cream">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="eyebrow text-violet">De Sfeermakers</p>
            <h1 className="truncate text-xl font-extrabold text-primary">Beheer</h1>
          </div>
          <Button variant="soft" onClick={signOut}>
            <LogOut /> Uitloggen
          </Button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {role.isLoading ? (
          <p className="text-muted-foreground">Laden…</p>
        ) : !role.data ? (
          <p className="rounded-2xl bg-card p-6 ring-1 ring-border">
            Dit account heeft geen beheerrechten.
          </p>
        ) : (
          <Tabs defaultValue="aanvragen">
            <TabsList className="h-auto flex-wrap">
              <TabsTrigger value="aanvragen">Aanvragen</TabsTrigger>
              <TabsTrigger value="opties">Formulieropties</TabsTrigger>
              <TabsTrigger value="sfeeracts">Sfeeracts</TabsTrigger>
              <TabsTrigger value="homepage">Homepagekaarten</TabsTrigger>
              <TabsTrigger value="feedback">Feedback voor de bouwer</TabsTrigger>
            </TabsList>
            <TabsContent value="aanvragen" className="mt-6">
              <Requests />
            </TabsContent>
            <TabsContent value="sfeeracts" className="mt-6">
              <ActCatalogAdmin />
            </TabsContent>
            <TabsContent value="homepage" className="mt-6">
              <HomepageCardsAdmin />
            </TabsContent>
            <TabsContent value="feedback" className="mt-6">
              <BuilderFeedbackAdmin />
            </TabsContent>
            <TabsContent value="opties" className="mt-6 space-y-8">
              {LISTS.map((l) => (
                <OptionList key={l.key} listKey={l.key} title={l.title} icons={l.icons} />
              ))}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </main>
  );
}

function Requests() {
  const qc = useQueryClient();
  const key = ["admin", "requests"];
  const q = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("requests")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return data;
    },
  });
  const update = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("requests").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("requests").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: key }),
  });

  if (q.isLoading) return <p className="text-muted-foreground">Aanvragen laden…</p>;
  if (q.error) return <p className="text-destructive">Aanvragen konden niet worden geladen.</p>;
  if (!q.data?.length) return <p className="text-muted-foreground">Nog geen aanvragen ontvangen.</p>;
  return (
    <ul className="space-y-4">
      {q.data.map((r: Req) => (
        <li key={r.id} className="rounded-2xl bg-card p-5 ring-1 ring-border">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:flex sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="font-bold text-primary">{r.name}</p>
              <p className="break-words text-sm">
                <a className="text-violet underline" href={`mailto:${r.email}`}>{r.email}</a>
                {r.phone ? ` · ${r.phone}` : ""}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {new Date(r.created_at).toLocaleString("nl-NL")} ·{" "}
                {r.flow === "wizard" ? "Uitgebreide aanvraag" : "Korte aanvraag"}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <select
                aria-label="Status"
                className="min-h-10 rounded-lg border border-input bg-card px-2 text-sm"
                value={r.status}
                onChange={(e) => update.mutate({ id: r.id, status: e.target.value })}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Aanvraag verwijderen"
                onClick={() => confirm("Deze aanvraag verwijderen?") && remove.mutate(r.id)}
              >
                <Trash2 />
              </Button>
            </div>
          </div>
          <dl className="mt-4 grid gap-2 sm:grid-cols-2">
            {Object.entries((r.details ?? {}) as Record<string, string>).map(([k, v]) => (
              <div key={k} className="rounded-lg bg-muted p-3">
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 whitespace-pre-wrap break-words text-sm">{String(v)}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
  `optie-${Date.now()}`;

function OptionList({ listKey, title, icons }: { listKey: string; title: string; icons: boolean }) {
  const qc = useQueryClient();
  const qk = ["admin", "options", listKey];
  const [newLabel, setNewLabel] = useState("");
  const q = useQuery({
    queryKey: qk,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("form_options")
        .select("*")
        .eq("list_key", listKey)
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });
  const done = () => {
    qc.invalidateQueries({ queryKey: qk });
    qc.invalidateQueries({ queryKey: formOptionsQueryKey });
  };
  const save = useMutation({
    mutationFn: async ({ id, ...patch }: Partial<Opt> & { id: string }) => {
      const { error } = await supabase.from("form_options").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: done,
  });
  const add = useMutation({
    mutationFn: async (label: string) => {
      const max = Math.max(-1, ...(q.data ?? []).map((o) => o.sort_order));
      const { error } = await supabase.from("form_options").insert({
        list_key: listKey,
        label,
        option_id: icons ? slug(label) : label,
        icon: icons ? "sparkles" : null,
        sort_order: max + 1,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setNewLabel("");
      done();
    },
  });
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("form_options").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: done,
  });
  const move = async (i: number, dir: -1 | 1) => {
    const list = q.data ?? [];
    const a = list[i], b = list[i + dir];
    if (!a || !b) return;
    await supabase.from("form_options").update({ sort_order: b.sort_order }).eq("id", a.id);
    await supabase.from("form_options").update({ sort_order: a.sort_order }).eq("id", b.id);
    done();
  };

  return (
    <section className="rounded-2xl bg-card p-5 ring-1 ring-border">
      <h2 className="text-lg font-bold text-primary">{title}</h2>
      {(save.error || add.error || remove.error) && (
        <p className="mt-2 text-sm text-destructive" role="alert">
          Opslaan mislukt. Bestaat deze optie al?
        </p>
      )}
      <ul className="mt-4 divide-y divide-border">
        {(q.data ?? []).map((o, i) => (
          <li key={o.id} className="flex flex-wrap items-center gap-2 py-3">
            <Input
              aria-label="Naam"
              defaultValue={o.label}
              className="min-w-0 flex-1 basis-48"
              onBlur={(e) => {
                const v = e.target.value.trim();
                if (v && v !== o.label) save.mutate({ id: o.id, label: v });
              }}
            />
            {icons && (
              <IconPicker label={`Icoon voor ${o.label}`} value={o.icon ?? "sparkles"} onChange={(icon) => save.mutate({ id: o.id, icon })} />
            )}
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={o.active} onCheckedChange={(v) => save.mutate({ id: o.id, active: v })} />
              Zichtbaar
            </label>
            <Button variant="ghost" size="icon" aria-label="Omhoog" disabled={i === 0} onClick={() => move(i, -1)}>
              <ArrowUp />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Omlaag" disabled={i === (q.data?.length ?? 0) - 1} onClick={() => move(i, 1)}>
              <ArrowDown />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Optie verwijderen"
              onClick={() => confirm(`"${o.label}" verwijderen?`) && remove.mutate(o.id)}
            >
              <Trash2 />
            </Button>
          </li>
        ))}
      </ul>
      <form
        className="mt-3 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (newLabel.trim()) add.mutate(newLabel.trim());
        }}
      >
        <Input
          aria-label={`Nieuwe optie voor ${title}`}
          placeholder="Nieuwe optie"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          className="min-w-0 flex-1 basis-48"
        />
        <Button type="submit" variant="brand" disabled={add.isPending}>
          <Plus /> Toevoegen
        </Button>
      </form>
    </section>
  );
}
