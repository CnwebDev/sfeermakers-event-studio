import kids from "@/assets/kids-party.jpg";
import magician from "@/assets/magician.jpg";
import clown from "@/assets/children-clown.jpg";
import street from "@/assets/theatrical-street.jpg";
import surprise from "@/assets/theatrical-surprise.jpg";
import welcome from "@/assets/theatrical-welcome.jpg";

export const serviceLinks = [
  { to: "/kinderfeestje-organiseren-zwolle", label: "Entertainment voor kinderfeestjes" },
  { to: "/buurtfeest-organiseren-zwolle", label: "Entertainment voor buurtfeesten" },
] as const;
export type LocalService = {
  path: (typeof serviceLinks)[number]["to"];
  label: string;
  title: string;
  seoTitle: string;
  description: string;
  image: string;
  alt: string;
  intro: string;
  event: string;
  service?: string;
  note: string;
  sections: { title: string; text: string; items?: { title: string; text: string }[] }[];
  faq: { question: string; answer: string }[];
  highlights: string[];
  gallery: { src: string; alt: string }[];
};
export const localServices: [LocalService, LocalService] = [
  {
    path: "/kinderfeestje-organiseren-zwolle",
    label: "Entertainment voor kinderfeestjes",
    title: "Entertainment voor jouw kinderfeestje in Zwolle",
    seoTitle: "Kinderfeestje: entertainment op maat in Zwolle | De Sfeermakers",
    description: "Een vrolijk personage en persoonlijke interactie voor jouw kinderfeest in Zwolle. Samen stemmen we het entertainment af op de kinderen en jouw wensen.",
    image: kids,
    alt: "Illustratieve sfeerfoto van een kinderfeest in de tuin",
    intro: "Samen lachen en verwonderen: ieder kinderfeest is anders. Laat je inspireren door acts en vertel ons over de kinderen. Wij stemmen het entertainment persoonlijk af, zonder het complete feestje te organiseren.",
    event: "kinderfeest",
    service: "interactie",
    note: "Ik zoek entertainment op maat voor een kinderfeestje in Zwolle.",
    sections: [
      {
        title: "Een personage dat bij de kinderen past",
        text: "De voorbeelden zijn inspiratie, geen vast programma. We bespreken de leeftijd, interesses en groepsgrootte en zoeken samen een passende invulling.",
        items: [
          { title: "Humor en verwondering", text: "Vertel welke sfeer je zoekt: vrolijk, verrassend of avontuurlijk." },
          { title: "Ballonnenclown", text: "Een speels personage en persoonlijke ontmoetingen met de kinderen." },
          { title: "Een eigen thema", text: "Deel het favoriete thema van de kinderen en bespreek de mogelijkheden voor maatwerk." },
        ],
      },
      { title: "Persoonlijke aandacht", text: "Geef aan hoeveel kinderen er zijn, wat hun leeftijden zijn en of het feest binnen of buiten plaatsvindt. Zo kunnen we de interactie afstemmen op jouw groep." },
      { title: "Specialist in entertainment", text: "Sfeermakers levert sfeer en beleving door acts. We bieden geen feestverhuur, catering of volledige organisatie van het kinderfeest." },
      { title: "Van idee naar aanvraag", text: "Kies Kinderfeest en vertel welk entertainment je aanspreekt. Je kunt ook kiezen voor persoonlijk advies of Verras me maar. Samen komen we tot een passende sfeer." },
    ],
    highlights: ["Persoonlijke interactie", "Een vrolijk personage", "Een thema op maat", "Afgestemd op jouw groep"],
    gallery: [
      { src: magician, alt: "Illustratieve sfeerfoto van een goochelaar met kinderen" },
      { src: clown, alt: "Illustratieve sfeerfoto van een clown met ballonnen" },
      { src: kids, alt: "Illustratieve sfeerfoto van een kinderfeest" },
    ],
    faq: [
      { question: "Organiseren jullie het hele kinderfeest?", answer: "Nee. Wij zijn gespecialiseerd in sfeeracts en entertainment. Je organiseert het feest zelf; samen stemmen we de act af op jouw wensen." },
      { question: "Moet ik de datum al weten?", answer: "Nee. Datum, locatie en aantal gasten mogen nog onbekend zijn." },
      { question: "Kan het entertainment op maat?", answer: "Ja. Vertel over de kinderen, hun interesses en de sfeer die je zoekt. De voorbeelden zijn een vertrekpunt voor een persoonlijk voorstel." },
    ],
  },
  {
    path: "/buurtfeest-organiseren-zwolle",
    label: "Entertainment voor buurtfeesten",
    title: "Sfeeracts voor jouw buurtfeest in Zwolle",
    seoTitle: "Buurtfeest Zwolle: sfeeracts en entertainment | De Sfeermakers",
    description: "Straattheater, typetjes en persoonlijke interactie voor een buurt- of straatfeest in Zwolle. Entertainment op maat, geen volledige feestorganisatie.",
    image: street,
    alt: "Illustratieve sfeerfoto van straattheater tussen bezoekers",
    intro: "Een verrassende ontmoeting of een komisch typetje brengt buren bij elkaar. Vertel over jouw buurt- of straatfeest; we stemmen het entertainment persoonlijk af op de bezoekers en de sfeer die je zoekt.",
    event: "buurtfeest",
    service: "straattheater",
    note: "Ik zoek sfeeracts voor een buurt- of straatfeest in Zwolle.",
    sections: [
      {
        title: "Sfeer tussen de bezoekers",
        text: "Ieder buurtfeest is anders. De acts zijn voorbeelden ter inspiratie; samen bekijken we wat past bij jouw straat, plein en publiek.",
        items: [
          { title: "Straattheater", text: "Een karaktervol personage dat tussen bezoekers voor verrassende ontmoetingen zorgt." },
          { title: "Interactieve typetjes", text: "Humor en persoonlijk contact als aanvulling op jouw programma." },
          { title: "Een thema op maat", text: "Deel het verhaal of thema van de buurt en laat ons meedenken." },
        ],
      },
      { title: "Persoonlijk afstemmen", text: "Vertel over de bezoekers, de locatie en het moment waarop je entertainment zoekt. We bespreken de toon en interactie die bij jouw buurt passen." },
      { title: "Entertainment, geen volledige organisatie", text: "Jullie organiseren het buurtfeest; wij richten ons op de sfeeract en beleving. Feestverhuur en volledige evenementorganisatie behoren niet tot ons aanbod." },
      { title: "Zo start je jouw aanvraag", text: "Kies Buurt- / straatfeest en vertel welke sfeer je voor ogen hebt. Een specifieke act is niet nodig: persoonlijk advies en Verras me maar zijn ook mogelijk." },
    ],
    highlights: ["Straattheater tussen bezoekers", "Humoristische typetjes", "Persoonlijk contact", "Een invulling op maat"],
    gallery: [
      { src: street, alt: "Illustratieve sfeerfoto van interactief straattheater" },
      { src: surprise, alt: "Illustratieve sfeerfoto van een theatrale verrassing" },
      { src: welcome, alt: "Illustratieve sfeerfoto van een persoonlijke ontmoeting" },
    ],
    faq: [
      { question: "Organiseren jullie het hele buurtfeest?", answer: "Nee. Sfeermakers is specialist in sfeer en entertainment. Wij stemmen de act af; de organisatie van het buurtfeest blijft bij jullie." },
      { question: "Moet ik al een act hebben gekozen?", answer: "Nee. Deel jouw wensen en laat ons meedenken over een passende invulling." },
      { question: "Kunnen jullie rekening houden met verschillende leeftijden?", answer: "Vertel wie er komen. Samen bespreken we welke personages en interactie bij jouw bezoekers passen." },
    ],
  },
];
