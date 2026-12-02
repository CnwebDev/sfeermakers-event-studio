/**
 * Beheerbare formulierconfiguratie.
 *
 * Alles hier is platte, serialiseerbare data (geen React-componenten), zodat
 * deze lijst later één-op-één uit een database of admin-omgeving kan komen.
 * Iconen worden via een tekstsleutel (`icon`) gekoppeld; zie icon-registry.ts.
 */
export type ManagedOption = {
  id: string;
  label: string;
  icon?: string;
  active?: boolean;
  order?: number;
};

export type RequestFormConfig = {
  eventTypes: ManagedOption[];
  services: ManagedOption[];
  guests: ManagedOption[];
  budgets: ManagedOption[];
  contactPrefs: ManagedOption[];
};

export const requestFormConfig: RequestFormConfig = {
  eventTypes: [
    { id: "bruiloft", label: "Bruiloft", icon: "rings" },
    { id: "verjaardag", label: "Verjaardagsfeest", icon: "cake" },
    { id: "kinderfeest", label: "Kinderfeest", icon: "party-popper" },
    { id: "bedrijfsfeest", label: "Bedrijfsfeest", icon: "briefcase" },
    { id: "jubileum", label: "Jubileum", icon: "toast" },
    { id: "tuinfeest", label: "Tuinfeest", icon: "tent" },
    { id: "festival", label: "Festival", icon: "firework" },
    { id: "buurtfeest", label: "Buurt- / straatfeest", icon: "bunting" },
    { id: "foodtruckfestival", label: "Foodtruck-event", icon: "foodtruck" },
    { id: "opendag", label: "Open dag", icon: "store" },
    { id: "anders", label: "Anders", icon: "sparkles" },
    { id: "winkelcentrum", label: "Winkelcentrum / winkelgebied", icon: "store" },
    { id: "zorginstelling", label: "Zorginstelling / activiteitenmiddag", icon: "heart-handshake" },
    { id: "publieksevenement", label: "Gemeente / publieksevenement", icon: "building" },
  ],
  services: [
    { id: "straattheater", label: "Straattheater / typetjes", icon: "sparkles" },
    { id: "ontvangst", label: "Ontvangst- / entreeact", icon: "heart-handshake" },
    { id: "thema", label: "Seizoens- / thema-act", icon: "party-popper" },
    { id: "interactie", label: "Persoonlijk interactief entertainment", icon: "messages" },
    { id: "maatwerk", label: "Sfeeract op maat", icon: "wand" },
  ],
  guests: ["Tot 25", "25–50", "50–100", "100–250", "250+", "Nog onbekend"].map((label) => ({
    id: label,
    label,
  })),
  budgets: [
    "Tot €250",
    "€250 – €500",
    "€500 – €1.000",
    "€1.000 – €2.500",
    "€2.500 – €5.000",
    "€5.000 – €10.000",
    "€10.000+",
    "Nog geen idee",
  ].map((label) => ({ id: label, label })),
  contactPrefs: ["WhatsApp", "E-mail", "Telefonisch"].map((label) => ({ id: label, label })),
};

/** Alleen actieve opties, gesorteerd op `order` (daarna originele volgorde). */
export function activeOptions(list: ManagedOption[]): ManagedOption[] {
  return list
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.active !== false)
    .sort((a, b) => (a.o.order ?? a.i) - (b.o.order ?? b.i))
    .map(({ o }) => o);
}
