import { supabase } from "@/integrations/supabase/client";

/** Slaat een aanvraag op; alleen beheerders kunnen aanvragen teruglezen. */
export async function saveRequest(input: {
  flow: "wizard" | "compact";
  name: string;
  email: string;
  phone?: string;
  details: Record<string, string>;
}) {
  const { error } = await supabase.from("requests").insert({
    flow: input.flow,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone?.trim() || null,
    details: input.details,
  });
  if (error) throw new Error("Je aanvraag kon niet worden verstuurd. Probeer het opnieuw.");
}
