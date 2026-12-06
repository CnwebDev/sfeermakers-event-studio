import { useEffect, useId, useRef, useState } from "react";
import { ImagePlus, Link, RotateCcw, Upload, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { IMAGE_BUCKET, validImageReference } from "@/lib/managed-images";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Props = {
  value: string;
  onChange: (value: string) => void;
  upload: (file: File) => Promise<string>;
  uploading: boolean;
  disabled?: boolean;
  fallback?: string;
};
export function ImageField({ value, onChange, upload, uploading, disabled = false, fallback = "" }: Props) {
  const id = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState(value.startsWith("https:") ? "url" : "upload");
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    let cancelled = false;
    setBroken(false); setPreview("");
    if (!value.startsWith("storage:")) {
      setPreview(value && validImageReference(value) ? value : fallback);
      return;
    }
    void supabase.storage.from(IMAGE_BUCKET).createSignedUrl(value.slice(8), 3600).then(({ data, error: signingError }) => {
      if (cancelled) return;
      if (signingError) setError("Het afbeeldingsvoorbeeld kon niet worden geladen.");
      else setPreview(data.signedUrl);
    });
    return () => { cancelled = true; };
  }, [value, fallback]);
  const selectFile = async (file: File) => {
    setError("");
    try { onChange(await upload(file)); }
    catch (e) { setError(e instanceof Error ? e.message : "Uploaden is mislukt."); }
  };
  return <fieldset className="min-w-0 space-y-3 border-t border-border pt-4" disabled={disabled || uploading}>
    <legend className="text-sm font-semibold">Afbeelding</legend>
    <Tabs value={mode} onValueChange={setMode}>
      <TabsList aria-label="Afbeeldingsbron" className="h-11 max-w-full">
        <TabsTrigger value="upload" disabled={disabled || uploading} className="min-h-9 gap-2"><Upload className="h-4 w-4" /> Uploaden</TabsTrigger>
        <TabsTrigger value="url" disabled={disabled || uploading} className="min-h-9 gap-2"><Link className="h-4 w-4" /> Afbeeldingslink</TabsTrigger>
      </TabsList>
    </Tabs>
    {preview && !broken ? <img src={preview} onError={() => setBroken(true)} alt="Voorbeeld van de kaartafbeelding" className="aspect-[16/10] max-h-56 w-full rounded-lg bg-muted object-contain" />
      : <div className="flex aspect-[16/10] max-h-44 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-muted text-muted-foreground"><ImagePlus className="h-8 w-8" /><span className="text-sm">{broken ? "Afbeelding niet bereikbaar" : "Nog geen afbeelding"}</span></div>}
    {mode === "upload" ? <div className="space-y-2">
      <input ref={fileInput} id={`${id}-file`} aria-label="Afbeelding uploaden" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={disabled || uploading} onChange={e => { const file = e.target.files?.[0]; if (file) void selectFile(file); e.target.value = ""; }} />
      <Button type="button" variant="outline" disabled={disabled || uploading} onClick={() => fileInput.current?.click()}><Upload />{value ? "Andere afbeelding uploaden" : "Afbeelding uploaden"}</Button>
      <p className="text-xs text-muted-foreground">JPG, PNG of WebP · maximaal 5 MB</p>
    </div> : <div>
      <Label htmlFor={`${id}-url`}>Afbeeldingslink</Label>
      <Input id={`${id}-url`} type="url" placeholder="https://…" value={value.startsWith("storage:") ? "" : value} onChange={e => { setError(""); onChange(e.target.value); }} className="mt-2 min-h-11" />
      {value.startsWith("storage:") && <p className="mt-2 text-xs text-muted-foreground">De geüploade afbeelding blijft staan totdat je een link invoert.</p>}
      {value && !validImageReference(value) && <p role="alert" className="mt-2 text-sm text-destructive">Gebruik een afbeeldingslink die begint met https://.</p>}
    </div>}
    {value && <Button type="button" variant="ghost" size="sm" disabled={disabled || uploading} onClick={() => { setError(""); onChange(""); }}>{fallback ? <RotateCcw /> : <X />}{fallback ? "Standaardafbeelding terugzetten" : "Afbeelding verwijderen"}</Button>}
    {uploading && <p role="status" className="text-sm text-muted-foreground">Afbeelding uploaden…</p>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </fieldset>;
}