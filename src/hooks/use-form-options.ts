import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { requestFormConfig, type ManagedOption, type RequestFormConfig } from "@/content/request-options";
import { resolveIcon } from "@/components/site/icon-registry";
import type { Option } from "@/components/site/data";

export const LIST_KEYS = {
  event_types: "eventTypes",
  services: "services",
  guests: "guests",
  budgets: "budgets",
  contact_prefs: "contactPrefs",
} as const satisfies Record<string, keyof RequestFormConfig>;

export const formOptionsQueryKey = ["form-options", "public"] as const;

async function fetchConfig(): Promise<RequestFormConfig> {
  const { data, error } = await supabase
    .from("form_options")
    .select("list_key, option_id, label, icon, sort_order")
    .eq("active", true)
    .order("sort_order");
  if (error || !data?.length) return requestFormConfig;
  const cfg: RequestFormConfig = { eventTypes: [], services: [], guests: [], budgets: [], contactPrefs: [] };
  for (const r of data) {
    const k = LIST_KEYS[r.list_key as keyof typeof LIST_KEYS];
    if (!k) continue;
    const o: ManagedOption = { id: r.option_id, label: r.label, order: r.sort_order };
    if (r.icon) o.icon = r.icon;
    cfg[k].push(o);
  }
  return cfg;
}

/** Formulieropties uit het beheer, met de vaste lijst als terugval. */
export function useFormOptions() {
  const { data = requestFormConfig } = useQuery({
    queryKey: formOptionsQueryKey,
    queryFn: fetchConfig,
    staleTime: 5 * 60_000,
  });
  const opts = (l: ManagedOption[]): Option[] =>
    l.map((o) => ({ id: o.id, label: o.label, icon: resolveIcon(o.icon) }));
  const labels = (l: ManagedOption[]) => l.map((o) => o.label);
  return {
    EVENT_TYPES: opts(data.eventTypes),
    SERVICES_NEEDED: opts(data.services),
    GUESTS: labels(data.guests),
    BUDGETS: labels(data.budgets),
    CONTACT_PREFS: labels(data.contactPrefs),
  };
}
