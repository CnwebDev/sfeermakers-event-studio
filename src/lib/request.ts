import { EVENT_TYPES } from "@/components/site/data";
import { isRequestChoice } from "@/content/acts";

export type EntertainmentRequest = {
  name: string;
  email: string;
  event: string;
  choice: string;
  date: string;
  dateUnknown: boolean;
  place: string;
  notes: string;
  phone: string;
  company: string;
};
export const emptyRequest = (choice = ""): EntertainmentRequest => ({
  name: "",
  email: "",
  event: "",
  choice,
  date: "",
  dateUnknown: false,
  place: "",
  notes: "",
  phone: "",
  company: "",
});
export function validateRequest(
  s: EntertainmentRequest,
  eventIds: string[] = EVENT_TYPES.map((e) => e.id),
) {
  const errors: Partial<Record<keyof EntertainmentRequest, string>> = {};
  if (!s.name.trim()) errors.name = "Vul je naam in.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim()))
    errors.email = "Vul een geldig e-mailadres in.";
  if (!eventIds.includes(s.event)) errors.event = "Kies het type evenement.";
  if (!isRequestChoice(s.choice)) errors.choice = "Kies een act, categorie of laat ons meedenken.";
  return errors;
}
