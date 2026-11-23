import type { ComponentType, SVGProps } from "react";
import {
  Armchair,
  Briefcase,
  Building2,
  Cake,
  Camera,
  Compass,
  Gamepad2,
  GlassWater,
  Lightbulb,
  MapPin,
  Mic2,
  Music,
  PartyPopper,
  Puzzle,
  Sparkles,
  Store,
  Utensils,
  Baby,
  Wand2,
  ClipboardList,
  Flower2,
  HeartHandshake,
} from "lucide-react";
import {
  BuntingIcon,
  FireworkIcon,
  FoodtruckIcon,
  RingsIcon,
  SpeakerIcon,
  StageIcon,
  TentIcon,
  ToastIcon,
} from "./brand-icons";
import wedding from "@/assets/wedding.jpg";
import party from "@/assets/party.jpg";
import corporate from "@/assets/corporate.jpg";
import foodtruck from "@/assets/foodtruck.jpg";
import festival from "@/assets/festival.jpg";
import braderie from "@/assets/braderie.jpg";
import magician from "@/assets/magician.jpg";
import childrenClown from "@/assets/children-clown.jpg";
import bouncyCastle from "@/assets/bouncy-castle.jpg";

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
  { id: "foodtrucks", label: "Foodtrucks", icon: FoodtruckIcon },
  { id: "catering", label: "Catering / buffet", icon: Utensils },
  { id: "bar", label: "Bar / drankjes", icon: GlassWater },
  { id: "dj", label: "DJ", icon: Music },
  { id: "liveband", label: "Liveband / artiest", icon: Mic2 },
  { id: "geluid", label: "Geluid / licht", icon: SpeakerIcon },
  { id: "tent", label: "Tent / overkapping", icon: TentIcon },
  { id: "meubilair", label: "Meubilair", icon: Armchair },
  { id: "decoratie", label: "Decoratie / styling", icon: BuntingIcon },
  { id: "locatie", label: "Locatie zoeken", icon: MapPin },
  { id: "fotografie", label: "Fotografie / video", icon: Camera },
  { id: "springkussen", label: "Springkussen(s)", icon: Puzzle },
  { id: "kinderen", label: "Goochelaar / kinderclown", icon: Baby },
  { id: "spellen", label: "Spellen / activiteiten", icon: Gamepad2 },
  { id: "organisatie", label: "Volledige organisatie", icon: ClipboardList },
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
  icon: Icon;
  preselect: string[];
  servicePreset?: string[];
  notePreset?: string;
};

export const CATEGORIES: Category[] = [
  {
    title: "Bruiloften",
    text: "Een gezellig trouwfeest in de tuin of feesttent, met alles wat je nodig hebt.",
    image: wedding,
    icon: RingsIcon,
    preselect: ["bruiloft"],
  },
  {
    title: "Feesten & partijen",
    text: "Verjaardag, kinderfeestje of tuinfeest: wij zorgen dat het écht een feest wordt.",
    image: party,
    icon: ToastIcon,
    preselect: ["verjaardag"],
  },
  {
    title: "Bedrijfsevenementen",
    text: "Personeelsborrel, BBQ of open dag: gezellig samen, zonder gedoe.",
    image: corporate,
    icon: Building2,
    preselect: ["bedrijfsfeest"],
  },
  {
    title: "Foodtruck-events",
    text: "Eén of een paar leuke foodtrucks op je buurtfeest, plein of grasveld.",
    image: foodtruck,
    icon: FoodtruckIcon,
    preselect: ["foodtruckfestival"],
  },
  {
    title: "Festivals & muziek",
    text: "Dorpsfeest, buurtoptreden of lokaal muziekfeest, met licht en geluid erbij.",
    image: festival,
    icon: FireworkIcon,
    preselect: ["festival"],
  },
  {
    title: "Maatwerk & bijzondere evenementen",
    text: "Braderie, verenigingsfeest of eigen idee? We denken graag mee.",
    image: braderie,
    icon: Wand2,
    preselect: ["anders"],
  },
  {
    title: "Goochelaar op een kinderfeest",
    text: "Vrolijke trucs en verwonderde gezichten: een beetje magie voor jouw kinderfeestje.",
    image: magician,
    icon: Wand2,
    preselect: ["verjaardag"],
    servicePreset: ["kinderen"],
    notePreset: "Ik heb interesse in een goochelaar op een kinderfeest.",
  },
  {
    title: "Kinderclown",
    text: "Samen lachen, spelen en plezier maken met een vrolijke clown op jouw feestje.",
    image: childrenClown,
    icon: PartyPopper,
    preselect: ["verjaardag"],
    servicePreset: ["kinderen"],
    notePreset: "Ik heb interesse in een kinderclown.",
  },
  {
    title: "Springkussens",
    text: "Lekker springen en spelen op een kleurrijk springkussen bij je kinderfeest of buurtfeest.",
    image: bouncyCastle,
    icon: Gamepad2,
    preselect: ["verjaardag"],
    servicePreset: ["springkussen"],
    notePreset: "Ik heb interesse in springkussens.",
  },
];

export const FEATURES: { label: string; icon: Icon }[] = [
  { label: "Tenten & overkappingen", icon: TentIcon },
  { label: "Meubilair & inrichting", icon: Armchair },
  { label: "Catering & foodtrucks", icon: FoodtruckIcon },
  { label: "Bars & drankvoorzieningen", icon: GlassWater },
  { label: "DJ's & livemuziek", icon: Music },
  { label: "Licht & geluid", icon: SpeakerIcon },
  { label: "Podia & techniek", icon: StageIcon },
  { label: "Decoratie & styling", icon: Flower2 },
  { label: "Fotografie & video", icon: Camera },
  { label: "Kinderentertainment", icon: PartyPopper },
  { label: "Spellen & activiteiten", icon: Puzzle },
  { label: "Complete evenementorganisatie", icon: Compass },
];

export const STEP_ICONS = { idea: Lightbulb };
