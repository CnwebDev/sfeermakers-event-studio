import type { ComponentType, SVGProps } from "react";
import {
  Briefcase, Building2, Cake, HeartHandshake, Lightbulb,
  MessagesSquare, PartyPopper, Sparkles, Store, Wand2,
} from "lucide-react";
import { BuntingIcon, FireworkIcon, FoodtruckIcon, RingsIcon, TentIcon, ToastIcon } from "./brand-icons";
import foodtruck from "@/assets/foodtruck.jpg";
import magician from "@/assets/magician.jpg";
import wedding from "@/assets/wedding.jpg";
import party from "@/assets/party.jpg";
import childrenClown from "@/assets/children-clown.jpg";
import theatricalBusiness from "@/assets/theatrical-business.jpg";
import theatricalStreet from "@/assets/theatrical-street.jpg";
import theatricalSurprise from "@/assets/theatrical-surprise.jpg";

export type Icon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;
export type Option = { id: string; label: string; icon: Icon };

export const EVENT_TYPES: Option[] = [
  { id: "bruiloft", label: "Bruiloft", icon: RingsIcon },
  { id: "verjaardag", label: "Verjaardagsfeest", icon: Cake },
  { id: "kinderfeest", label: "Kinderfeest", icon: PartyPopper },
  { id: "bedrijfsfeest", label: "Bedrijfsfeest", icon: Briefcase },
  { id: "jubileum", label: "Jubileum", icon: ToastIcon },
  { id: "tuinfeest", label: "Tuinfeest", icon: TentIcon },
  { id: "festival", label: "Festival", icon: FireworkIcon },
  { id: "buurtfeest", label: "Buurt- / straatfeest", icon: BuntingIcon },
  { id: "foodtruckfestival", label: "Foodtruck-event", icon: FoodtruckIcon },
  { id: "opendag", label: "Open dag", icon: Store },
  { id: "anders", label: "Anders", icon: Sparkles },
  { id: "winkelcentrum", label: "Winkelcentrum / winkelgebied", icon: Store },
  { id: "zorginstelling", label: "Zorginstelling / activiteitenmiddag", icon: HeartHandshake },
  { id: "publieksevenement", label: "Gemeente / publieksevenement", icon: Building2 },
];

export const SERVICES_NEEDED: Option[] = [
  { id: "straattheater", label: "Straattheater / typetjes", icon: Sparkles },
  { id: "ontvangst", label: "Ontvangst- / entreeact", icon: HeartHandshake },
  { id: "thema", label: "Seizoens- / thema-act", icon: PartyPopper },
  { id: "interactie", label: "Persoonlijk interactief entertainment", icon: MessagesSquare },
  { id: "maatwerk", label: "Sfeeract op maat", icon: Wand2 },
];

export const GUESTS = ["Tot 25", "25–50", "50–100", "100–250", "250+", "Nog onbekend"];
export const BUDGETS = [
  "Tot €250",
  "€250 – €500",
  "€500 – €1.000",
  "€1.000 – €2.500",
  "€2.500 – €5.000",
  "€5.000 – €10.000",
  "€10.000+",
  "Nog geen idee",
];
export const CONTACT_PREFS = ["WhatsApp", "E-mail", "Telefonisch"];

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
    imageAlt: "Sfeerimpressie van een gezellig verjaardagsfeest",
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
    title: "Goochelaar op een kinderfeest",
    text: "Vrolijke trucs en verwonderde gezichten: een beetje magie voor jouw kinderfeestje.",
    image: magician,
    imageAlt: "Sfeerimpressie van een goochelaar op een kinderfeest",
    icon: Wand2,
    preselect: ["kinderfeest"],
    servicePreset: ["interactie"],
    notePreset: "Ik heb interesse in een goochelaar op een kinderfeest.",
  },
  {
    title: "Kinderclown",
    text: "Ballonfiguren, een vrolijk personage en persoonlijke interactie met kinderen.",
    image: childrenClown,
    imageAlt: "Sfeerimpressie van een kinderclown met ballonnen",
    icon: PartyPopper,
    preselect: ["kinderfeest"],
    servicePreset: ["interactie"],
    notePreset: "Ik heb interesse in een kinderclown.",
  },

];

export const STEP_ICONS = { idea: Lightbulb };
