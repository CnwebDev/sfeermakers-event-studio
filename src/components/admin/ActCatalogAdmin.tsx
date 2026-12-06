import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { actCatalogQueryKey } from "@/hooks/use-act-catalog";
import { fallbackActImage } from "@/content/act-catalog";
import { slugify } from "@/lib/act-catalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Category = Tables<"act_categories">;
type Act = Tables<"acts"> & { act_category_links: { category_id: string }[] };
type ActDraft = {
  id: string | null;
  slug: string;
  name: string;
  intro: string;
  imageUrl: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  active: boolean;
  categoryIds: string[];
};

const inputClass = "min-h-11 rounded-lg border-input bg-card";

export function ActCatalogAdmin() {
  const qc = useQueryClient();
  const queryKey = ["admin", "act-catalog"] as const;
  const [newCategory, setNewCategory] = useState("");
  const [draft, setDraft] = useState<ActDraft | null>(null);
  const q = useQuery({
    queryKey,
    queryFn: async () => {
      const [categoryResult, actResult] = await Promise.all([
        supabase.from("act_categories").select("*").order("sort_order"),
        supabase.from("acts").select("*, act_category_links(category_id)").order("name"),
      ]);
      if (categoryResult.error) throw categoryResult.error;
      if (actResult.error) throw actResult.error;
      return {
        categories: categoryResult.data ?? [],
        acts: (actResult.data ?? []) as Act[],
      };
    },
  });

  const refresh = () => {
    void qc.invalidateQueries({ queryKey });
    void qc.invalidateQueries({ queryKey: actCatalogQueryKey });
  };
  const addCategory = useMutation({
    mutationFn: async (name: string) => {
      const categories = q.data?.categories ?? [];
      const { error } = await supabase.from("act_categories").insert({
        name,
        slug: slugify(name),
        sort_order: Math.max(-1, ...categories.map((category) => category.sort_order)) + 1,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setNewCategory("");
      refresh();
    },
  });
  const renameCategory = useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      const { error } = await supabase.from("act_categories").update({ name }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const toggleCategory = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      const { error } = await supabase.from("act_categories").update({ active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const removeCategory = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("act_categories").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const toggleAct = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      const { error } = await supabase.from("acts").update({ active }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const removeAct = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("acts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: refresh,
  });
  const saveAct = useMutation({
    mutationFn: async (value: ActDraft) => {
      const name = value.name.trim();
      const intro = value.intro.trim();
      if (!name || !intro) throw new Error("Vul een naam en korte beschrijving in.");
      if (!value.categoryIds.length) throw new Error("Kies minimaal één categorie.");
      const payload = {
        name,
        intro,
        image_url: value.imageUrl.trim(),
        image_alt: value.imageAlt.trim(),
        image_fit: value.imageFit,
        active: value.active,
      };
      let actId = value.id;
      if (actId) {
        const { error } = await supabase.from("acts").update(payload).eq("id", actId);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("acts")
          .insert({
            ...payload,
            slug: slugify(name),
            sort_order: Math.max(0, ...(q.data?.acts ?? []).map((act) => act.sort_order)) + 1,
          })
          .select("id")
          .single();
        if (error) throw error;
        actId = data.id;
      }
      const { error: deleteError } = await supabase
        .from("act_category_links")
        .delete()
        .eq("act_id", actId);
      if (deleteError) throw deleteError;
      const { error: linkError } = await supabase.from("act_category_links").insert(
        value.categoryIds.map((categoryId) => ({ act_id: actId, category_id: categoryId })),
      );
      if (linkError) throw linkError;
    },
    onSuccess: () => {
      setDraft(null);
      refresh();
    },
  });

  const openNewAct = () => {
    const firstCategory = q.data?.categories[0]?.id;
    setDraft({
      id: null,
      slug: "",
      name: "",
      intro: "",
      imageUrl: "",
      imageAlt: "",
      imageFit: "cover",
      active: true,
      categoryIds: firstCategory ? [firstCategory] : [],
    });
  };
  const openAct = (act: Act) => {
    setDraft({
      id: act.id,
      slug: act.slug,
      name: act.name,
      intro: act.intro,
      imageUrl: act.image_url,
      imageAlt: act.image_alt,
      imageFit: act.image_fit === "contain" ? "contain" : "cover",
      active: act.active,
      categoryIds: act.act_category_links.map((link) => link.category_id),
    });
  };
  const errors = [
    addCategory.error,
    renameCategory.error,
    toggleCategory.error,
    removeCategory.error,
    toggleAct.error,
    removeAct.error,
  ].filter(Boolean);

  if (q.isLoading) return <p className="text-muted-foreground">Sfeeracts laden…</p>;
  if (q.error) {
    return <p role="alert" className="text-destructive">De Sfeeracts-catalogus kon niet worden geladen.</p>;
  }
  const categories = q.data?.categories ?? [];
  const acts = q.data?.acts ?? [];

  return (
    <div className="space-y-8">
      {errors.length > 0 && (
        <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          De laatste wijziging is niet opgeslagen. Controleer of de naam nog niet bestaat en probeer opnieuw.
        </p>
      )}
      <section className="rounded-2xl bg-card p-5 ring-1 ring-border" aria-labelledby="act-categories-title">
        <h2 id="act-categories-title" className="text-xl font-bold text-primary">Categorieën</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Zichtbare categorieën verschijnen als filter boven de Sfeeracts-pagina.
        </p>
        <ul className="mt-4 divide-y divide-border">
          {categories.map((category) => (
            <li key={category.id} className="flex flex-wrap items-center gap-3 py-3">
              <Input
                aria-label={`Naam van ${category.name}`}
                defaultValue={category.name}
                className={`${inputClass} min-w-0 flex-1 basis-56`}
                onBlur={(event) => {
                  const name = event.target.value.trim();
                  if (name && name !== category.name) renameCategory.mutate({ id: category.id, name });
                }}
              />
              <label className="flex min-h-11 items-center gap-2 text-sm">
                <Switch
                  checked={category.active}
                  onCheckedChange={(active) => toggleCategory.mutate({ id: category.id, active })}
                  aria-label={`${category.name} zichtbaar`}
                />
                Zichtbaar
              </label>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${category.name} verwijderen`}
                onClick={() => {
                  if (confirm(`Categorie "${category.name}" verwijderen? De acts blijven bestaan, maar deze categoriekoppelingen verdwijnen.`)) {
                    removeCategory.mutate(category.id);
                  }
                }}
              >
                <Trash2 />
              </Button>
            </li>
          ))}
        </ul>
        <form
          className="mt-4 flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (newCategory.trim()) addCategory.mutate(newCategory.trim());
          }}
        >
          <Input
            aria-label="Nieuwe categorie"
            placeholder="Nieuwe categorie"
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
            className={`${inputClass} min-w-0 flex-1 basis-56`}
          />
          <Button type="submit" variant="brand" disabled={addCategory.isPending}>
            <Plus /> Categorie toevoegen
          </Button>
        </form>
      </section>

      <section className="rounded-2xl bg-card p-5 ring-1 ring-border" aria-labelledby="acts-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="acts-title" className="text-xl font-bold text-primary">Acts en inspiratiekaarten</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Koppel iedere kaart aan een of meerdere categorieën. De kaarten blijven alfabetisch op de site staan.
            </p>
          </div>
          <Button variant="brand" onClick={openNewAct} disabled={!categories.length}>
            <Plus /> Nieuwe act
          </Button>
        </div>
        <ul className="mt-5 grid gap-3 lg:grid-cols-2">
          {acts.map((act) => {
            const fallback = fallbackActImage(act.slug);
            const imageUrl = act.image_url || fallback?.url;
            const linkedNames = categories
              .filter((category) => act.act_category_links.some((link) => link.category_id === category.id))
              .map((category) => category.name);
            return (
              <li key={act.id} className="flex min-w-0 gap-3 rounded-xl border border-border p-3">
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt=""
                      className={`h-full w-full ${act.image_fit === "contain" ? "object-contain" : "object-cover"}`}
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-primary">{act.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {linkedNames.length ? linkedNames.join(" · ") : "Geen categorie gekoppeld"}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1">
                    <Button variant="outline" size="sm" onClick={() => openAct(act)}>
                      <Pencil /> Bewerken
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleAct.mutate({ id: act.id, active: !act.active })}
                    >
                      {act.active ? "Verbergen" : "Tonen"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`${act.name} verwijderen`}
                      onClick={() => {
                        if (confirm(`"${act.name}" definitief verwijderen?`)) removeAct.mutate(act.id);
                      }}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {!acts.length && <p className="mt-5 text-muted-foreground">Nog geen acts toegevoegd.</p>}
      </section>

      <Dialog open={draft !== null} onOpenChange={(open) => !open && setDraft(null)}>
        <DialogContent className="max-h-[92svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Act bewerken" : "Nieuwe act"}</DialogTitle>
            <DialogDescription>
              Deze gegevens verschijnen op de kaart in het Sfeeracts-overzicht.
            </DialogDescription>
          </DialogHeader>
          {draft && (
            <form
              className="grid gap-5"
              onSubmit={(event) => {
                event.preventDefault();
                saveAct.mutate(draft);
              }}
            >
              <div>
                <Label htmlFor="act-name">Naam *</Label>
                <Input
                  id="act-name"
                  required
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  className={`${inputClass} mt-2`}
                />
              </div>
              <div>
                <Label htmlFor="act-intro">Korte beschrijving *</Label>
                <Textarea
                  id="act-intro"
                  required
                  rows={4}
                  value={draft.intro}
                  onChange={(event) => setDraft({ ...draft, intro: event.target.value })}
                  className="mt-2 bg-card"
                />
              </div>
              <fieldset>
                <legend className="text-sm font-medium">Categorieën *</legend>
                <p className="mt-1 text-sm text-muted-foreground">Kies er minimaal één. Meerdere keuzes zijn mogelijk.</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {categories.map((category) => (
                    <label key={category.id} className="flex min-h-11 items-center gap-3 rounded-lg border border-border px-3 py-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-5 w-5 accent-violet"
                        checked={draft.categoryIds.includes(category.id)}
                        onChange={(event) => setDraft({
                          ...draft,
                          categoryIds: event.target.checked
                            ? [...draft.categoryIds, category.id]
                            : draft.categoryIds.filter((id) => id !== category.id),
                        })}
                      />
                      {category.name}{!category.active ? " (verborgen)" : ""}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <Label htmlFor="act-image">Afbeeldings-URL</Label>
                <Input
                  id="act-image"
                  type="url"
                  value={draft.imageUrl}
                  onChange={(event) => setDraft({ ...draft, imageUrl: event.target.value })}
                  placeholder="https://…"
                  className={`${inputClass} mt-2`}
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Laat dit bij een bestaande kaart leeg om de huidige afbeelding te behouden.
                </p>
              </div>
              <div>
                <Label htmlFor="act-alt">Beschrijving van de afbeelding</Label>
                <Input
                  id="act-alt"
                  value={draft.imageAlt}
                  onChange={(event) => setDraft({ ...draft, imageAlt: event.target.value })}
                  className={`${inputClass} mt-2`}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="act-fit">Weergave van de afbeelding</Label>
                  <select
                    id="act-fit"
                    value={draft.imageFit}
                    onChange={(event) => setDraft({ ...draft, imageFit: event.target.value === "contain" ? "contain" : "cover" })}
                    className="mt-2 min-h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
                  >
                    <option value="cover">Kader vullen</option>
                    <option value="contain">Hele afbeelding tonen</option>
                  </select>
                </div>
                <label className="flex min-h-11 items-center gap-3 self-end text-sm">
                  <Switch
                    checked={draft.active}
                    onCheckedChange={(active) => setDraft({ ...draft, active })}
                    aria-label="Act zichtbaar"
                  />
                  Zichtbaar op de website
                </label>
              </div>
              {saveAct.error && (
                <p role="alert" className="text-sm text-destructive">
                  {saveAct.error instanceof Error ? saveAct.error.message : "Opslaan is mislukt."}
                </p>
              )}
              <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
                <Button type="button" variant="outline" onClick={() => setDraft(null)}>Annuleren</Button>
                <Button type="submit" variant="brand" disabled={saveAct.isPending}>
                  {saveAct.isPending ? "Opslaan…" : "Act opslaan"}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
