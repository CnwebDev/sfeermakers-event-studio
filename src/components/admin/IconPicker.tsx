import { useState } from "react";
import { Check, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { iconRegistry, resolveIcon } from "@/components/site/icon-registry";

const labels: Record<string, string> = {
  rings: "Trouwringen", cake: "Verjaardagstaart", "party-popper": "Feest", briefcase: "Zakelijk",
  toast: "Proosten", tent: "Tent", firework: "Vuurwerk", bunting: "Vlaggetjes", foodtruck: "Foodtruck",
  store: "Winkel", sparkles: "Schittering", "heart-handshake": "Persoonlijke aandacht", building: "Bedrijf",
  messages: "Gesprek", wand: "Magie",
};

export function IconPicker({ value, onChange, label = "Icoon kiezen" }: { value: string; onChange: (key: string) => void; label?: string }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const Selected = resolveIcon(value);
  const entries = Object.entries(iconRegistry).filter(([key]) => `${labels[key] ?? key} ${key}`.toLowerCase().includes(search.toLowerCase().trim()));
  return <>
    <Button type="button" variant="outline" aria-label={label} onClick={() => { setSearch(""); setOpen(true); }}>
      <Selected className="text-violet" /> {labels[value] ?? "Kies een icoon"}
    </Button>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85svh] max-w-xl overflow-y-auto rounded-lg">
        <DialogHeader><DialogTitle>Kies een passend icoon</DialogTitle><DialogDescription>Selecteer het icoon dat bij deze kaart of formulieroptie past.</DialogDescription></DialogHeader>
        <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label="Iconen zoeken" placeholder="Zoek bijvoorbeeld feest, magie of zakelijk" value={search} onChange={e => setSearch(e.target.value)} className="pl-9" /></div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {entries.map(([key, Icon]) => <Button type="button" key={key} variant="outline" aria-label={labels[key] ?? key} aria-pressed={key === value} className={`relative h-24 min-w-0 flex-col gap-2 whitespace-normal px-2 text-xs ${key === value ? "border-violet bg-accent" : ""}`} onClick={() => { onChange(key); setOpen(false); }}>
            <Icon className="h-7 w-7 text-primary" /><span>{labels[key] ?? key}</span>{key === value && <Check className="absolute right-1 top-1 h-3 w-3 text-violet" />}
          </Button>)}
        </div>
        {!entries.length && <p className="text-sm text-muted-foreground">Geen iconen gevonden.</p>}
      </DialogContent>
    </Dialog>
  </>;
}