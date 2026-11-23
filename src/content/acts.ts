import kees_kniep_0 from "@/assets/acts/kees-kniep-0.webp.asset.json";
import gladde_gerrit_0 from "@/assets/acts/gladde-gerrit-0.webp.asset.json";
import clochard_0 from "@/assets/acts/clochard-0.webp.asset.json";
import butler_piet_positief_0 from "@/assets/acts/butler-piet-positief-0.webp.asset.json";
import ober_stuntel_0 from "@/assets/acts/ober-stuntel-0.webp.asset.json";
import freek_flits_0 from "@/assets/acts/freek-flits-0.webp.asset.json";
import freek_flits_photo from "@/assets/acts/freek-flits-photo.webp.asset.json";
import steltenballonnenclown_0 from "@/assets/acts/steltenballonnenclown-0.webp.asset.json";
import steltenballonnenclown_1 from "@/assets/acts/steltenballonnenclown-1.webp.asset.json";
import steltenmagier_0 from "@/assets/acts/steltenmagier-0.webp.asset.json";
import steltenmagier_1 from "@/assets/acts/steltenmagier-1.webp.asset.json";
import steltenlakei_0 from "@/assets/acts/steltenlakei-0.webp.asset.json";
import ballonnenclown_0 from "@/assets/acts/ballonnenclown-0.webp.asset.json";
import piraat_0 from "@/assets/acts/piraat-0.webp.asset.json";
import lopende_kerstboom_0 from "@/assets/acts/lopende-kerstboom-0.webp.asset.json";
import lopende_kerstboom_1 from "@/assets/acts/lopende-kerstboom-1.webp.asset.json";
import lopende_kerstboom_2 from "@/assets/acts/lopende-kerstboom-2.webp.asset.json";
import kerstfiets_0 from "@/assets/acts/kerstfiets-0.webp.asset.json";
import kerstfiets_1 from "@/assets/acts/kerstfiets-1.webp.asset.json";
import kerstfiets_2 from "@/assets/acts/kerstfiets-2.webp.asset.json";
import kerstman_op_stelten_0 from "@/assets/acts/kerstman-op-stelten-0.webp.asset.json";
import freekVideo from "@/assets/acts/freek-flits.mp4.asset.json";
import clochardVideo from "@/assets/acts/clochard.mp4.asset.json";
import entertainmentHero from "@/assets/acts/entertainment-hero.webp.asset.json";

export type ActImage = { url: string; alt: string; source: string };
export type Act = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  description: string;
  events: string[];
  images: ActImage[];
  source: string;
  video?: { kind: "mp4" | "youtube"; url: string; source: string };
};
export type ActCategory = {
  slug: string;
  name: string;
  title: string;
  intro: string;
  featured: string;
  context: string;
};
export const actHero = entertainmentHero.url;
export const nationwide = "Vanuit Zwolle, door heel Nederland";
export const helpChoice = "help";
export const acts: Act[] = [
  {
    slug: "allesverkoper-kees-kniep",
    name: "Allesverkoper Kees Kniep",
    category: "straattheater",
    intro:
      "Een verkoopverhaal met een knipoog: Kees maakt van een gewone ontmoeting een komisch moment.",
    description:
      "Met zijn bijzondere producten en overtuigende praatjes betrekt Kees bezoekers bij zijn eigenzinnige verkoopwereld. Het plezier zit in het gesprek: wat hij aanbiedt, blijkt nét anders dan je verwacht. Een karaktervolle toevoeging aan een markt of winkelgebied.",
    events: [
      "Braderieën en jaarmarkten",
      "Winkelcentra en koopdagen",
      "Festivals en publieksactiviteiten",
    ],
    source: "https://www.stephanwust.nl/straattheater/",
    images: [
      {
        url: kees_kniep_0.url,
        alt: "Allesverkoper Kees Kniep van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Allesverkoper-Kees-Kniep-1-1-scaled.jpg",
      },
    ],
  },
  {
    slug: "gladde-gerrit",
    name: "Gladde Gerrit",
    category: "straattheater",
    intro: "Een glad verkooppraatje, een ondeugende blik en volop interactie met voorbijgangers.",
    description:
      "Gerrit is dol op alles wat glimt en probeert zijn vondsten met veel bravoure aan de man te brengen. Zijn schimmige handel is theater met een flinke knipoog. Bezoekers raken al pratend onderdeel van het spel.",
    events: ["Braderieën en markten", "Winkelcentra", "Bedrijfs- en publieksfeesten"],
    source: "https://www.stephanwust.nl/straattheater/",
    images: [
      {
        url: gladde_gerrit_0.url,
        alt: "Gladde Gerrit van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Gladde-Gerrit-1-1-1024x1427.jpg",
      },
    ],
  },
  {
    slug: "clochard",
    name: "Clochard / Zwerver",
    category: "straattheater",
    intro: "Een Frans geïnspireerd personage dat met humor en karakter de aandacht trekt.",
    description:
      "Met zijn stokbrood, uitgesproken uitstraling en Parijse knipoog zet de Clochard een eigen wereld neer. Zijn ontmoetingen met het publiek maken de act persoonlijk en verrassend. Bespreek de toon en het publiek met ons, zodat het karakter bij de gelegenheid past.",
    events: [
      "Evenementen met een Frans thema",
      "Straatfestivals en braderieën",
      "Publieksactiviteiten",
    ],
    source: "https://www.stephanwust.nl/straattheater/",
    images: [
      {
        url: clochard_0.url,
        alt: "Clochard / Zwerver van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Clochard-zwever-1-1-1024x1342.jpg",
      },
    ],
    video: {
      kind: "mp4",
      url: clochardVideo.url,
      source: "https://www.stephanwust.nl/wp-content/uploads/2023/06/Video-Clochard.mp4",
    },
  },
  {
    slug: "butler-piet-positief",
    name: "Butler Piet Positief",
    category: "bedrijfsentertainment",
    intro:
      "Een energieke ontvangst met een glimlach: Piet brengt gasten meteen in de juiste stemming.",
    description:
      "Piet combineert de nette uitstraling van een butler met enthousiasme en humor. Hij maakt contact, helpt de sfeer ontspannen en geeft de ontvangst een eigen karakter. Een entertainmentact rondom jouw evenement, geen vervanging van de volledige organisatie.",
    events: [
      "Bedrijfsfeesten en personeelsevenementen",
      "Ontvangsten en entrees",
      "Bruiloften en bijeenkomsten",
    ],
    source: "https://www.stephanwust.nl/bedrijfsfeest/",
    images: [
      {
        url: butler_piet_positief_0.url,
        alt: "Butler Piet Positief van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Piet-Positief-1.jpg",
      },
    ],
  },
  {
    slug: "ober-stuntel",
    name: "Ober Stuntel",
    category: "bedrijfsentertainment",
    intro:
      "Een komische ober voor wie ogenschijnlijk eenvoudige dingen onverwacht ingewikkeld worden.",
    description:
      "Stuntel speelt met de verwachtingen van gasten: zijn onhandigheid zorgt voor herkenbare, luchtige momenten aan tafel en tussen het publiek. Dit is een acteur in de rol van ober, bedoeld als aanvulling op de echte bediening.",
    events: [
      "Diners en bedrijfsfeesten",
      "Personeelsbijeenkomsten",
      "Feesten met tafelgezelschappen",
    ],
    source: "https://www.stephanwust.nl/bedrijfsfeest/",
    images: [
      {
        url: ober_stuntel_0.url,
        alt: "Ober Stuntel van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Ober-Goof-Stuntel-1-1-1024x1112.jpg",
      },
    ],
  },
  {
    slug: "fotograaf-freek-flits",
    name: "Fotograaf Freek Flits",
    category: "bedrijfsentertainment",
    intro: "Freek zet gasten niet alleen op de foto, maar vooral aan het lachen.",
    description:
      "Deze energieke fotoact draait om het contact met de gasten. Freek maakt van poseren een grappige belevenis en betrekt mensen bij het moment. Hij is een entertainer in de rol van fotograaf; professionele eventfotografie is een andere dienst.",
    events: ["Bedrijfsfeesten", "Ontvangsten en feestelijke bijeenkomsten", "Particuliere feesten"],
    source: "https://www.stephanwust.nl/bedrijfsfeest/",
    images: [
      {
        url: freek_flits_0.url,
        alt: "Fotograaf Freek Flits – beeld uit de actvideo van Stephan Wüst",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/03/Video-Freek-Flits.mp4",
      },
      {
        url: freek_flits_photo.url,
        alt: "Fotograaf Freek Flits van Stephan Wüst",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Fotograaf-paparazzi-Freek-Flits-3-500x380.jpg",
      },
    ],
    video: {
      kind: "mp4",
      url: freekVideo.url,
      source: "https://www.stephanwust.nl/wp-content/uploads/2023/03/Video-Freek-Flits.mp4",
    },
  },
  {
    slug: "steltenballonnenclown",
    name: "Steltenballonnenclown",
    category: "steltenacts",
    intro: "Ballonfiguren, humor en een opvallende verschijning hoog boven het publiek.",
    description:
      "Deze clown combineert de uitstraling van stelten met het plezier van ballonkunst. Hij zoekt contact met kinderen en andere bezoekers, waardoor ook mensen om de act heen meegenieten. Bespreek de ruimte, het publiek en de locatie bij je aanvraag.",
    events: ["Festivals en braderieën", "Winkelcentra en publieksdagen", "Familie-evenementen"],
    source: "https://www.stephanwust.nl/stelten-acts/",
    images: [
      {
        url: steltenballonnenclown_0.url,
        alt: "Steltenballonnenclown van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Stelten-Ballonnenclown-2-1-1024x1534.jpg",
      },
      {
        url: steltenballonnenclown_1.url,
        alt: "Steltenballonnenclown van Stephan Wüst, kostuum en personage – foto 2",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Stelten-ballonnenclown-1-1-1024x1534.jpg",
      },
    ],
  },
  {
    slug: "steltenmagier",
    name: "Steltenmagiër",
    category: "steltenacts",
    intro: "Een mysterieuze verschijning die direct sfeer geeft aan een thematisch evenement.",
    description:
      "Met zijn kostuum en karakter brengt de magiër een spannend accent tussen het publiek. Zijn uitstraling sluit aan op griezelige en historische thema’s. Geef de leeftijd van de bezoekers en de gewenste sfeer door, zodat we de invulling kunnen bespreken.",
    events: [
      "Halloween-evenementen",
      "Historische themafeesten",
      "Festivals met een mysterieus thema",
    ],
    source: "https://www.stephanwust.nl/stelten-acts/",
    images: [
      {
        url: steltenmagier_0.url,
        alt: "Steltenmagiër van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Stelten-Magier-1-1.jpg",
      },
      {
        url: steltenmagier_1.url,
        alt: "Steltenmagiër van Stephan Wüst, kostuum en personage – foto 2",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Magier-2-1.jpg",
      },
    ],
  },
  {
    slug: "steltenlakei",
    name: "Steltenlakei",
    category: "steltenacts",
    intro: "Een statige verschijning op stelten, met ruimte voor een onverwachte knipoog.",
    description:
      "De lakei geeft een ontvangst of evenement een historisch karakter. Zijn opvallende kostuum en hoogte trekken de aandacht, terwijl het contact met bezoekers de humor toevoegt. Een bijzondere entreeact of mobiele aanvulling op een themadag.",
    events: ["Historische evenementen", "Bijzondere ontvangsten", "Themafeesten en publieksdagen"],
    source: "https://www.stephanwust.nl/stelten-acts/",
    images: [
      {
        url: steltenlakei_0.url,
        alt: "Steltenlakei van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Stelten-Lakei-1-1024x1707.jpg",
      },
    ],
  },
  {
    slug: "ballonnenclown",
    name: "Ballonnenclown",
    category: "kinderentertainment",
    intro: "Ballonfiguren en vrolijke ontmoetingen voor kinderen én de mensen eromheen.",
    description:
      "De ballonnenclown maakt van ballonkunst een interactief moment. Niet alleen het resultaat, maar ook het spel en de humor tijdens het maken horen bij de act. Vertel ons hoeveel kinderen je verwacht en waar de activiteit plaatsvindt.",
    events: ["Kinder- en familiefeesten", "Braderieën en winkelcentra", "Bedrijfsfamiliedagen"],
    source: "https://www.stephanwust.nl/straattheater/",
    images: [
      {
        url: ballonnenclown_0.url,
        alt: "Ballonnenclown van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/03/Ballonnenclown-3.jpg",
      },
    ],
  },
  {
    slug: "piraat",
    name: "Piraat",
    category: "kinderentertainment",
    intro:
      "Een avontuurlijk personage dat de fantasie prikkelt en bezoekers bij zijn verhaal betrekt.",
    description:
      "Met een herkenbaar piratenkarakter ontstaat ruimte voor speels contact en humor. De act kan een kindergericht evenement of een nautisch thema extra kleur geven. Bespreek vooraf de doelgroep en het verhaal dat bij jouw gelegenheid past.",
    events: [
      "Kindergerichte evenementen",
      "Nautische themafeesten",
      "Familiedagen en publieksactiviteiten",
    ],
    source: "https://www.stephanwust.nl/straattheater/",
    images: [
      {
        url: piraat_0.url,
        alt: "Piraat van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Piraat-met-badboot-2-1.jpg",
      },
    ],
  },
  {
    slug: "lopende-kerstboom",
    name: "Lopende kerstboom",
    category: "seizoensacts",
    intro:
      "Een kerstboom die niet stil blijft staan: verlichting, muziek en vrolijk contact met bezoekers.",
    description:
      "Deze wandelende kerstverschijning maakt van decoratie een levend personage. Tussen het publiek zorgen de feestelijke uitstraling en ludieke reacties voor verrassende ontmoetingen. Een herkenbaar accent op een kerstmarkt of winterevenement.",
    events: ["Kerstmarkten", "Winkelcentra in de feestperiode", "Winterevenementen"],
    source: "https://www.stephanwust.nl/kerstacts/",
    images: [
      {
        url: lopende_kerstboom_0.url,
        alt: "Lopende kerstboom van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstboom-5-1024x683.jpg",
      },
      {
        url: lopende_kerstboom_1.url,
        alt: "Lopende kerstboom van Stephan Wüst, kostuum en personage – foto 2",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstboom-2-1024x1707.jpg",
      },
      {
        url: lopende_kerstboom_2.url,
        alt: "Lopende kerstboom van Stephan Wüst, kostuum en personage – foto 3",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstboom-3-1024x1405.jpg",
      },
    ],
  },
  {
    slug: "kerstfiets",
    name: "Kerstfiets",
    category: "seizoensacts",
    intro:
      "Een opvallende kerstverschijning op wielen, met een eigenzinnige manier van contact maken.",
    description:
      "De kerstfiets trekt de aandacht met zijn thematische uitstraling en de interactie rondom de fiets. Een speels alternatief voor een vaste kerstontvangst. Geef de locatie en beschikbare ruimte door om de inzet te bespreken.",
    events: [
      "Kerstmarkten en winteractiviteiten",
      "Winkelgebieden",
      "Thema-evenementen rond kerst",
    ],
    source: "https://www.stephanwust.nl/kerstacts/",
    images: [
      {
        url: kerstfiets_0.url,
        alt: "Kerstfiets van Stephan Wüst, kostuum en personage",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstfiets-2.jpg",
      },
      {
        url: kerstfiets_1.url,
        alt: "Kerstfiets van Stephan Wüst, kostuum en personage – foto 2",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstfiets-4-1024x1536.jpeg",
      },
      {
        url: kerstfiets_2.url,
        alt: "Kerstfiets van Stephan Wüst, kostuum en personage – foto 3",
        source: "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstfiets-5-1024x933.jpg",
      },
    ],
  },
  {
    slug: "kerstman-op-stelten",
    name: "Kerstman op stelten",
    category: "seizoensacts",
    intro:
      "Een herkenbare kerstfiguur die boven de bezoekers uitsteekt en voor feestelijke ontmoetingen zorgt.",
    description:
      "De kerstman op stelten voegt een opvallend personage toe aan de kerstsfeer. Zijn verschijning is zichtbaar tussen het publiek en nodigt uit tot contact. Bespreek het terrein, het publiek en de gewenste invulling bij je aanvraag.",
    events: ["Kerstmarkten", "Winkelcentra", "Feestelijke winterevenementen"],
    source: "https://www.stephanwust.nl/kerstacts/",
    images: [
      {
        url: kerstman_op_stelten_0.url,
        alt: "Kerstman op stelten van Stephan Wüst, kostuum en personage",
        source:
          "https://www.stephanwust.nl/wp-content/uploads/2023/02/Kerstman-en-vrouw-op-stelten-1024x1365.jpg",
      },
    ],
  },
];
export const actCategories: ActCategory[] = [
  {
    slug: "straattheater",
    name: "Straattheater en typetjes",
    title: "Straattheater boeken",
    intro:
      "Interactieve acteurs, eigenzinnige personages en humor tussen het publiek. Voor festivals, braderieën en winkelgebieden.",
    featured: "allesverkoper-kees-kniep",
    context:
      "Een ontmoeting hoeft niet lang te duren om bij te blijven. Onze typetjes reageren op bezoekers en geven een markt, plein of evenement een eigen verhaal. Bespreek de sfeer, looproutes en doelgroep; zo zoeken we een karakter dat aansluit.",
  },
  {
    slug: "steltenacts",
    name: "Steltenacts",
    title: "Steltenact boeken",
    intro:
      "Opvallende personages die boven het publiek uitsteken, met kostuums en persoonlijk contact.",
    featured: "steltenlakei",
    context:
      "Een steltenact voegt hoogte en karakter toe zonder een groot podium centraal te zetten. Van een statige lakei tot een mysterieuze magiër: de uitstraling sluit aan op het thema. Vermeld de ondergrond, doorgangen en beschikbare ruimte bij je aanvraag.",
  },
  {
    slug: "kinderentertainment",
    name: "Kinderentertainment",
    title: "Clown en kinderentertainment aanvragen",
    intro: "Ballonnen, humor, avontuur en verwondering voor kinderen en families.",
    featured: "ballonnenclown",
    context:
      "Kies entertainment dat past bij de leeftijd, interesses en grootte van de groep. De ballonnenclown en piraat maken kinderen onderdeel van de belevenis. Ook de bestaande goochelaar, kinderclown en springkussens blijven onderdeel van het dienstenoverzicht.",
  },
  {
    slug: "bedrijfsentertainment",
    name: "Bedrijfsfeesten en entreeacts",
    title: "Entertainment voor je bedrijfsfeest",
    intro:
      "Een humoristische ontvangst of verrassend moment tijdens een personeelsfeest, diner of zakelijke bijeenkomst.",
    featured: "butler-piet-positief",
    context:
      "Een butler, komische ober of fotoact kan het ijs breken en gesprekken op gang brengen. Sfeermaker verzorgt entertainment als aanvulling op jouw programma. Jij geeft de gelegenheid en gewenste toon aan; wij bespreken passende mogelijkheden.",
  },
  {
    slug: "seizoensacts",
    name: "Seizoens- en thema-acts",
    title: "Kerstentertainment en thema-acts",
    intro:
      "Karaktervolle acts voor kerst en thema-evenementen; voor andere seizoenen bespreken we je wensen.",
    featured: "lopende-kerstboom",
    context:
      "De eerste selectie bevat drie echte kerstacts en een steltenmagiër voor mysterieuze thema’s. Zoek je entertainment voor Pasen, Halloween of een eigen thema? Leg je idee aan ons voor; een passend voorstel wordt afgestemd, niet vooraf beloofd.",
  },
  {
    slug: "zorginstellingen",
    name: "Entertainment voor zorginstellingen",
    title: "Entertainment voor verzorgingstehuizen",
    intro: "Persoonlijke aandacht, herkenning en een gezellig moment voor ouderen en bewoners.",
    featured: "",
    context:
      "Denk aan nostalgie, herkenbare liedjes en rustig contact met het publiek. Vertel ons over de bewoners, groepsgrootte en setting. We bespreken een passende invulling; specifieke muzikale artiesten of uitvoeringen worden niet vooraf toegezegd.",
  },
  {
    slug: "op-maat",
    name: "Entertainment op maat",
    title: "Hulp bij het kiezen van entertainment",
    intro: "Nog geen act op het oog? Vertel ons over jouw evenement en de sfeer die je zoekt.",
    featured: "fotograaf-freek-flits",
    context:
      "Een ontvangst, ontmoetingen tussen het publiek of juist een herkenbaar themapersonage: de vorm volgt jouw gelegenheid. Deel je idee, locatie en doelgroep. Sfeermaker denkt mee over entertainment als aanvulling op je programma.",
  },
];
export const findAct = (slug: string | undefined) => acts.find((a) => a.slug === slug);
export const findActCategory = (slug: string | undefined) =>
  actCategories.find((c) => c.slug === slug);
export const isRequestChoice = (choice: string) =>
  choice === helpChoice ||
  acts.some((a) => choice === `act:${a.slug}`) ||
  actCategories.some((c) => choice === `category:${c.slug}`);
export const requestChoiceLabel = (choice: string) =>
  choice === helpChoice
    ? "Help mij de juiste act kiezen"
    : choice.startsWith("act:")
      ? (findAct(choice.slice(4))?.name ?? "")
      : (findActCategory(choice.slice(9))?.name ?? "");
export const catalogPaths = () => [
  ...actCategories.map((c) => `/diensten/${c.slug}`),
  ...acts.map((a) => `/acts/${a.slug}`),
];

// Homepage shows each category once; the complete catalog remains unchanged.
export const homepageActCategories = actCategories.filter((c) => c.slug !== "op-maat");
export const relatedActs = (act: Act): Act[] => {
  const preferred =
    act.category === "bedrijfsentertainment"
      ? ["butler-piet-positief", "ober-stuntel", "fotograaf-freek-flits", "gladde-gerrit"]
      : acts.filter((a) => a.category === act.category).map((a) => a.slug);
  return preferred
    .filter((slug) => slug !== act.slug)
    .flatMap((slug) => {
      const item = findAct(slug);
      return item ? [item] : [];
    })
    .slice(0, 3);
};
