import type { ComponentType, SVGProps } from "react";
import {
  Briefcase, Building2, Cake, HeartHandshake, Lightbulb,
  MessagesSquare, PartyPopper, Sparkles, Store, Wand2,
} from "lucide-react";
import { BuntingIcon, FireworkIcon, FoodtruckIcon, RingsIcon, TentIcon, ToastIcon } from "./brand-icons";
import foodtruck from "@/assets/foodtruck.jpg";
import magician from "@/assets/adult-magician.jpg";
import wedding from "@/assets/wedding.jpg";
import party from "@/assets/adult-party.jpg";
import clown from "@/assets/adult-clown.jpg";
import theatricalBusiness from "@/assets/theatrical-business.jpg";
import theatricalStreet from "@/assets/theatrical-street.jpg";
import theatricalSurprise from "@/assets/theatrical-surprise.jpg";

import { activeOptions, requestFormConfig, type ManagedOption } from "@/content/request-options";
import { resolveIcon } from "./icon-registry";

export type Icon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;
export type Option = { id: string; label: string; icon: Icon };

const toOptions = (list: ManagedOption[]): Option[] =>
  activeOptions(list).map((o) => ({ id: o.id, label: o.label, icon: resolveIcon(o.icon) }));
const toLabels = (list: ManagedOption[]) => activeOptions(list).map((o) => o.label);

// Afgeleid uit de beheerbare configuratie in src/content/request-options.ts.
export const EVENT_TYPES: Option[] = toOptions(requestFormConfig.eventTypes);
export const SERVICES_NEEDED: Option[] = toOptions(requestFormConfig.services);
export const GUESTS = toLabels(requestFormConfig.guests);
export const BUDGETS = toLabels(requestFormConfig.budgets);
export const CONTACT_PREFS = toLabels(requestFormConfig.contactPrefs);

export type Category = {
  title: string;
  text: string;
  image: string;
  imageAlt?: string;
  imageFit?: "contain" | "cover";
  imageSource?: string;
  imageCredit?: string;
  icon: Icon;
  preselect: string[];
  servicePreset?: string[];
  notePreset?: string;
};

export const CATEGORIES: Category[] = [
  {
    title: "Bruiloften",
    text: "Een vrolijke ontvangst of fotoact als aanvulling op jouw trouwfeest.",
    image: wedding,
    imageAlt: "Sfeerimpressie van een feestelijke bruiloft met warme verlichting",
    icon: RingsIcon,
    preselect: ["bruiloft"],
  },
  {
    title: "Feesten & partijen",
    text: "Een komisch typetje en persoonlijke interactie voor jouw verjaardag of tuinfeest.",
    image: party,
    imageAlt: "Sfeerimpressie van een volwassen tuinfeest met een theatrale acteur",
    icon: ToastIcon,
    preselect: ["verjaardag"],
  },
  {
    title: "Bedrijfsevenementen",
    text: "Een ontvangst met humor voor jouw personeelsborrel, bedrijfsfeest of open dag.",
    image: theatricalBusiness,
    imageAlt: "Sfeerimpressie van een theatrale ontvangst op een informele bedrijfsborrel",
    icon: Building2,
    preselect: ["bedrijfsfeest"],
  },
  {
    title: "Foodtruck-events",
    text: "Interactief entertainment tussen bezoekers van jouw foodtruck-event.",
    image: foodtruck,
    imageAlt: "Sfeerimpressie van een foodtruck op een gezellig buurtfeest",
    icon: FoodtruckIcon,
    preselect: ["foodtruckfestival"],
  },
  {
    title: "Festivals & straattheater",
    text: "Karaktervolle acts en verrassende ontmoetingen tussen festivalbezoekers.",
    image: theatricalStreet,
    imageAlt: "Sfeerimpressie van interactief straattheater op een Nederlandse markt",
    icon: FireworkIcon,
    preselect: ["festival"],
  },
  {
    title: "Maatwerk & bijzondere evenementen",
    text: "Een bijzonder personage of verrassende invulling bij jouw thema of eigen idee.",
    image: theatricalSurprise,
    imageAlt: "Sfeerimpressie van een theatrale verrassing achter paarse gordijnen",
    icon: Wand2,
    preselect: ["anders"],
  },
  {
    title: "Goochelaar",
    text: "Verrassende goocheltrucs en humor, persoonlijk afgestemd op jouw volwassen gezelschap.",
    image: magician,
    imageAlt: "Sfeerimpressie van een goochelaar die volwassen gasten vermaakt",
    icon: Wand2,
    preselect: ["verjaardag"],
    servicePreset: ["interactie"],
    notePreset: "Ik heb interesse in een goochelaar voor een volwassen gezelschap.",
  },
  {
    title: "Clown",
    text: "Een karaktervolle clown met mimiek en humor, afgestemd op jouw volwassen gezelschap.",
    image: clown,
    imageAlt: "Sfeerimpressie van een theatrale clown tussen volwassen feestgasten",
    icon: PartyPopper,
    preselect: ["verjaardag"],
    servicePreset: ["interactie"],
    notePreset: "Ik heb interesse in een clown voor een volwassen gezelschap.",
  },

];

export const STEP_ICONS = { idea: Lightbulb };
