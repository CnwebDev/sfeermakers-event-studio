import {
  Briefcase, Building2, Cake, HeartHandshake, MessagesSquare, PartyPopper, Sparkles, Store, Wand2,
} from "lucide-react";
import { BuntingIcon, FireworkIcon, FoodtruckIcon, RingsIcon, TentIcon, ToastIcon } from "./brand-icons";
import type { Icon } from "./data";

/** Vertaalt een tekstsleutel uit de beheerbare configuratie naar een icoon. */
export const iconRegistry: Record<string, Icon> = {
  rings: RingsIcon,
  cake: Cake,
  "party-popper": PartyPopper,
  briefcase: Briefcase,
  toast: ToastIcon,
  tent: TentIcon,
  firework: FireworkIcon,
  bunting: BuntingIcon,
  foodtruck: FoodtruckIcon,
  store: Store,
  sparkles: Sparkles,
  "heart-handshake": HeartHandshake,
  building: Building2,
  messages: MessagesSquare,
  wand: Wand2,
};

export const resolveIcon = (key?: string): Icon => (key && iconRegistry[key]) || Sparkles;
