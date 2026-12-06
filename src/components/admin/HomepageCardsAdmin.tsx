import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { homepageCardsQueryKey, resolveHomepageImages } from "@/hooks/use-homepage-cards";
import { homepageFallbackImage } from "@/content/homepage-cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { IconPicker } from "./IconPicker";

type Card = Tables<"homepage_cards">;
type Draft = Pick<Card, "slug" | "title" | "description" | "image_url" | "image_alt" | "icon" | "active" | "sort_order"> & { id?: string };
const queryKey = ["admin", "homepage-cards"] as const;

export function HomepageCardsAdmin() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [preview, setPreview] = useState("");
  const [uploaded, setUploaded] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const q = useQuery({ queryKey, queryFn: async () => {
    const { data, error } = await supabase.from("homepage_cards").select("*").order("sort_order").order("id");
    if (error) throw error;
    const urls = await resolveHomepageImages(data.map(card => card.image_url));
    return { cards: data, urls };
  }});
  const refresh = () => { void qc.invalidateQueries({ queryKey }); void qc.invalidateQueries({ queryKey: homepageCardsQueryKey }); };
  const save = useMutation({ mutationFn: async (value: Draft) => {
    if (!value.title.trim() || !value.description.trim()) throw new Error("Vul een titel en beschrijving in.");
    if (!value.image_url && !homepageFallbackImage(value.slug)) throw new Error("Voeg een afbeelding toe.");
    const { id, ...fields } = value;
    const patch = { ...fields, title: fields.title.trim(), description: fields.description.trim(), image_alt: fields.image_alt.trim() || fields.title.trim() };
    const result = id ? await supabase.from("homepage_cards").update(patch).eq("id", id) : await supabase.from("homepage_cards").insert(patch);
    if (result.error) throw result.error;
    const unused = uploaded.filter(path => `storage:${path}` !== value.image_url);
    if (unused.length) await supabase.storage.from("homepage-images").remove(unused);
  }, onSuccess: () => { setDraft(null); setUploaded([]); refresh(); }});
  const update = useMutation({ mutationFn: async ({ id, ...patch }: Partial<Card> & { id: string }) => {
    const { error } = await supabase.from("homepage_cards").update(patch).eq("id", id); if (error) throw error;
  }, onSuccess: refresh });
  const remove = useMutation({ mutationFn: async (id: string) => {
    const { error } = await supabase.from("homepage_cards").delete().eq("id", id); if (error) throw error;
  }, onSuccess: refresh });
  const move = useMutation({ mutationFn: async ({ index, direction }: { index: number; direction: number }) => {
    const cards = q.data?.cards ?? []; const a = cards[index], b = cards[index + direction]; if (!a || !b) return;
    // The unique ordinal positions are normalized after any previous deletion.
    const reordered = [...cards]; reordered[index] = b; reordered[index + direction] = a;
    for (const [sort_order, card] of reordered.entries()) {
      const { error } = await supabase.from("homepage_cards").update({ sort_order }).eq("id", card.id); if (error) throw error;
    }
  }, onSettled: refresh });
  const openCard = (card?: Card) => {
    save.reset(); setUploadError(""); setUploaded([]);
    setDraft(card ?? { slug: crypto.randomUUID(), title: "", description: "", image_url: "", image_alt: "", icon: "sparkles", active: true, sort_order: Math.max(-1, ...(q.data?.cards ?? []).map(item => item.sort_order)) + 1 });
    setPreview(card ? q.data?.urls.get(card.image_url) || homepageFallbackImage(card.slug) : "");
  };
  const close = () => {
    if (uploading || save.isPending) return;
    if (uploaded.length) void supabase.storage.from("homepage-images").remove(uploaded);
    setUploaded([]); setDraft(null);
  };
  const upload = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setUploadError("Kies een JPG-, PNG- of WebP-afbeelding."); return; }
    if (file.size > 5 * 1024 * 1024) { setUploadError("De afbeelding mag maximaal 5 MB zijn."); return; }
    setUploading(true); setUploadError("");
    const ext = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp";
    const path = `cards/${crypto.randomUUID()}.${ext}`;
    try {
      const { error } = await supabase.storage.from("homepage-images").upload(path, file, { contentType: file.type }); if (error) throw error;
      setUploaded(paths => [...paths, path]);
      const { data, error: signingError } = await supabase.storage.from("homepage-images").createSignedUrl(path, 3600); if (signingError) throw signingError;
      setPreview(data.signedUrl); setDraft(value => value ? { ...value, image_url: `storage:${path}` } : value);
    } catch { setUploadError("Uploaden is mislukt. Probeer het opnieuw."); }
    finally { setUploading(false); }
  };
  if (q.isLoading) return <p>Homepagekaarten laden…</p>;
  if (q.error) return <p role="alert" className="text-destructive">De homepagekaarten konden niet worden geladen.</p>;
  const cards = q.data?.cards ?? [];
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold text-primary">Onze mogelijkheden · homepage</h2><Button variant="brand" onClick={() => openCard()}><Plus /> Nieuwe kaart</Button></div>
    {(update.error || remove.error || move.error) && <p role="alert" className="text-destructive">Wijziging niet opgeslagen. Probeer opnieuw.</p>}
    <ul className="grid gap-3 lg:grid-cols-2">{cards.map((card, index) => <li key={card.id} className="flex min-w-0 gap-3 rounded-lg border border-border bg-card p-3">
      <img src={q.data?.urls.get(card.image_url) || homepageFallbackImage(card.slug)} alt="" className="h-24 w-20 shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1"><h3 className="font-bold text-primary">{card.title}</h3><p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{card.description}</p>
        <div className="mt-3 flex flex-wrap items-center gap-1"><Button variant="outline" size="sm" onClick={() => openCard(card)}><Pencil /> Bewerken</Button>
          <Switch aria-label={`${card.title} zichtbaar`} checked={card.active} onCheckedChange={active => update.mutate({ id: card.id, active })} /><span className="mr-2 text-xs">{card.active ? "Zichtbaar" : "Verborgen"}</span>
          <Button variant="ghost" size="icon" aria-label={`${card.title} omhoog`} disabled={index === 0 || move.isPending} onClick={() => move.mutate({ index, direction: -1 })}><ArrowUp /></Button>
          <Button variant="ghost" size="icon" aria-label={`${card.title} omlaag`} disabled={index === cards.length - 1 || move.isPending} onClick={() => move.mutate({ index, direction: 1 })}><ArrowDown /></Button>
          <Button variant="ghost" size="icon" aria-label={`${card.title} verwijderen`} onClick={() => confirm(`"${card.title}" verwijderen?`) && remove.mutate(card.id)}><Trash2 /></Button>
        </div>
      </div>
    </li>)}</ul>
    {!cards.length && <p className="text-muted-foreground">Nog geen homepagekaarten.</p>}
    <Dialog open={draft !== null} onOpenChange={open => !open && close()}><DialogContent className="max-h-[92svh] max-w-2xl overflow-y-auto rounded-lg"><DialogHeader><DialogTitle>{draft?.id ? "Homepagekaart bewerken" : "Nieuwe homepagekaart"}</DialogTitle><DialogDescription>Beheer de afbeelding, tekst en het icoon van deze mogelijkheid.</DialogDescription></DialogHeader>
      {draft && <form className="grid gap-4" onSubmit={e => { e.preventDefault(); save.mutate(draft); }}>
        <div><Label htmlFor="home-title">Titel *</Label><Input id="home-title" required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} className="mt-2" /></div>
        <div><Label htmlFor="home-description">Korte beschrijving *</Label><Textarea id="home-description" required rows={3} value={draft.description} onChange={e => setDraft({ ...draft, description: e.target.value })} className="mt-2" /></div>
        <div className="flex flex-wrap items-center gap-3"><Label>Icoon</Label><IconPicker value={draft.icon} onChange={icon => setDraft({ ...draft, icon })} /></div>
        {preview && <img src={preview} alt="Voorbeeld van de kaartafbeelding" className="aspect-[16/10] max-h-56 w-full rounded-lg bg-muted object-contain" />}
        <div><Label htmlFor="home-upload" className="flex items-center gap-2"><ImagePlus className="h-4 w-4" /> Afbeelding uploaden (JPG, PNG, WebP · maximaal 5 MB)</Label><Input id="home-upload" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploading || save.isPending} className="mt-2" onChange={e => { const file = e.target.files?.[0]; if (file) void upload(file); e.target.value = ""; }} />{uploading && <p className="mt-2 text-sm" role="status">Afbeelding uploaden…</p>}{uploadError && <p role="alert" className="text-destructive">{uploadError}</p>}</div>
        <div><Label htmlFor="home-alt">Beschrijving van de afbeelding</Label><Input id="home-alt" value={draft.image_alt} onChange={e => setDraft({ ...draft, image_alt: e.target.value })} className="mt-2" /></div>
        <label className="flex items-center gap-3 text-sm"><Switch checked={draft.active} onCheckedChange={active => setDraft({ ...draft, active })} /> Zichtbaar op de homepage</label>
        {save.error && <p role="alert" className="text-destructive">{save.error instanceof Error ? save.error.message : "Opslaan is mislukt."}</p>}
        <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4"><Button type="button" variant="outline" disabled={uploading || save.isPending} onClick={close}>Annuleren</Button><Button type="submit" variant="brand" disabled={uploading || save.isPending}>{save.isPending ? "Opslaan…" : "Kaart opslaan"}</Button></div>
      </form>}
    </DialogContent></Dialog>
  </div>;
}