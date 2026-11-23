import springkussen from "@/assets/bouncy-castle.jpg";
import kids from "@/assets/kids-party.jpg";
import tent from "@/assets/family-tent.jpg";
import street from "@/assets/street-party.jpg";
import magician from "@/assets/magician.jpg";
import clown from "@/assets/children-clown.jpg";
import party from "@/assets/party.jpg";
import garden from "@/assets/garden-lights.jpg";
import foodtruck from "@/assets/foodtruck.jpg";
import braderie from "@/assets/braderie.jpg";
import festival from "@/assets/festival.jpg";

export const serviceLinks = [
  { to: "/springkussens-huren-zwolle", label: "Springkussens huren" },
  { to: "/kinderfeestje-organiseren-zwolle", label: "Kinderfeestjes" },
  { to: "/feestverhuur-zwolle", label: "Feestverhuur" },
  { to: "/buurtfeest-organiseren-zwolle", label: "Buurt- en straatfeesten" },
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
export const localServices: [LocalService, LocalService, LocalService, LocalService] = [
  {
    path: "/springkussens-huren-zwolle",
    label: "Springkussens huren",
    title: "Springkussen huren in Zwolle",
    seoTitle: "Springkussen huren Zwolle | De Sfeermakers",
    description:
      "Een springkussen voor je kinderfeest, tuinfeest of buurtfeest in Zwolle? Geef je wensen door aan De Sfeermakers en bespreek de mogelijkheden.",
    image: springkussen,
    alt: "Kleurrijk springkussen op een kleinschalig feest",
    intro:
      "Lekker springen, samen spelen en vrolijke gezichten. Ontdek de mogelijkheden voor een springkussen bij jouw feestje in Zwolle en omgeving. Voor entertainment en sfeeracts werken we vanuit Zwolle door heel Nederland.",
    event: "verjaardag",
    service: "springkussen",
    note: "Ik wil een springkussen huren in Zwolle.",
    sections: [
      {
        title: "Springplezier bij jouw feest",
        text: "Een springkussen kan een leuke invulling zijn voor kinderen tijdens een verjaardag, familiefeest of buurtfeest. Denk vooraf na over de leeftijd van de kinderen en de ruimte op je locatie.",
        items: [
          {
            title: "Kinderverjaardag",
            text: "Een actieve toevoeging aan een feest met spelletjes en kinderentertainment.",
          },
          {
            title: "Buurt- of familiefeest",
            text: "Een eigen speelplek voor de kinderen terwijl families samenkomen.",
          },
        ],
      },
      {
        title: "Wat kun je aanvragen?",
        text: "Springkussens behoren tot de bestaande mogelijkheden van De Sfeermakers. Een overzicht van modellen, afmetingen en prijzen is nog niet beschikbaar. Omschrijf daarom wat je zoekt; de concrete uitvoering en beschikbaarheid moeten worden afgestemd.",
      },
      {
        title: "Denk aan de plek en de begeleiding",
        text: "Noteer de beschikbare ruimte, de ondergrond en eventuele stroomvoorziening. Denk ook aan toezicht op de kinderen. Vraag welke gebruiksinstructies en afspraken voor het gekozen springkussen gelden. Bezorgen, opbouwen en ophalen zijn geen vaststaande toezegging: bespreek dit bij je aanvraag.",
      },
      {
        title: "Jouw wensen in een paar stappen",
        text: "Kies het type feest en Springkussen(s) in het formulier. Voeg datum, locatie, aantal gasten en je wensen voor een springkussen toe. Zijn deze gegevens nog niet bekend? Je kunt ze later afstemmen.",
      },
    ],
    highlights: [
      "Kinderverjaardag in de tuin",
      "Buurt- of straatfeest",
      "Combineren met clown of goochelaar",
      "Familiedag of schoolfeest",
    ],
    gallery: [
      { src: springkussen, alt: "Kleurrijk springkussen op een feest" },
      { src: kids, alt: "Kinderen spelen tijdens een tuinfeest" },
      { src: street, alt: "Straatfeest met slingers" },
    ],
    faq: [
      {
        question: "Zijn modellen en prijzen al bekend?",
        answer:
          "Er staat nog geen bevestigde modellen- of prijslijst op de website. Geef je wensen door om de mogelijkheden te bespreken.",
      },
      {
        question: "Kan ik een springkussen combineren met entertainment?",
        answer:
          "Je kunt in het formulier meerdere wensen opnemen, bijvoorbeeld een springkussen en een kinderclown of goochelaar. De combinatie moet vervolgens worden afgestemd.",
      },
      {
        question: "Wordt het springkussen bezorgd en opgebouwd?",
        answer:
          "Daarover staan nog geen bevestigde afspraken op de website. Vermeld je locatie en vraag naar bezorgen, opbouwen en ophalen.",
      },
    ],
  },
  {
    path: "/kinderfeestje-organiseren-zwolle",
    label: "Kinderfeestjes",
    title: "Kinderfeestje organiseren in Zwolle",
    seoTitle: "Kinderfeestje organiseren Zwolle | De Sfeermakers",
    description:
      "Ideeën voor een kinderfeestje in Zwolle: een goochelaar, kinderclown, springkussen of spelletjes. Stel je wensen samen bij De Sfeermakers.",
    image: kids,
    alt: "Kinderen spelen tijdens een tuinfeest met ballonnen",
    intro:
      "Een verjaardag vol lachen, spelen en verwondering. Kies wat bij de kinderen past en geef jouw ideeën voor een kinderfeestje in Zwolle en omgeving door.",
    event: "verjaardag",
    service: "kinderen",
    note: "Ik wil een kinderfeestje organiseren in Zwolle.",
    sections: [
      {
        title: "Wat maakt jouw kinderfeestje bijzonder?",
        text: "De bestaande mogelijkheden lopen van entertainment tot een actieve speelplek. Maak de keuzes passend bij de leeftijd, groepsgrootte en interesses van de kinderen.",
        items: [
          {
            title: "Een goochelaar",
            text: "Vrolijke trucs en verwondering voor een kleinschalig kinderfeest.",
          },
          {
            title: "Een kinderclown",
            text: "Samen lachen en plezier maken met speels entertainment.",
          },
          {
            title: "Springen en spelen",
            text: "Vraag naar springkussens of geef je wensen voor spellen en activiteiten door.",
          },
        ],
      },
      {
        title: "Een feestje dat bij jouw groep past",
        text: "Noteer de leeftijden, het aantal kinderen en of het feest binnen of buiten plaatsvindt. Geef ook de gewenste duur en bijzondere wensen aan. Zo heb je de belangrijkste informatie bij elkaar voor het afstemmen van entertainment.",
      },
      {
        title: "Ook de aankleding meenemen",
        text: "Denk je naast entertainment aan meubilair, decoratie, een tent of catering? Je kunt deze bestaande onderdelen in dezelfde aanvraag selecteren. Niet alles is nodig voor ieder feestje: kies alleen wat aansluit op jouw idee.",
      },
      {
        title: "Zo geef je je wensen door",
        text: "Start het formulier met Verjaardagsfeest en kies bijvoorbeeld Goochelaar / kinderclown of Springkussen(s). Vul de gegevens in die je al weet en beschrijf jouw ideale feestje bij de opmerkingen. Je kunt je keuzes bekijken en wijzigen voordat je afrondt.",
      },
    ],
    highlights: [
      "Goochelaar met verwondering",
      "Vrolijke kinderclown",
      "Springkussen en spellen",
      "Aankleding en traktaties",
    ],
    gallery: [
      { src: magician, alt: "Goochelaar vermaakt kinderen" },
      { src: clown, alt: "Kinderclown op een feestje" },
      { src: springkussen, alt: "Springkussen bij een kinderfeest" },
      { src: kids, alt: "Kinderen met ballonnen" },
    ],
    faq: [
      {
        question: "Welke soorten kinderentertainment staan op de website?",
        answer:
          "De bestaande dienstenkaarten tonen een goochelaar op een kinderfeest, een kinderclown en springkussens. Ook spellen en activiteiten kun je als wens selecteren.",
      },
      {
        question: "Moet ik de datum al weten?",
        answer:
          "Nee. Het formulier heeft een optie Datum nog niet bekend. Ook locatie en aantal gasten zijn optioneel.",
      },
      {
        question: "Kan ik meer dan één onderdeel kiezen?",
        answer:
          "Ja, de dienstenstap ondersteunt meerdere selecties. Beschrijf bij de opmerkingen welk entertainment je graag wilt combineren.",
      },
    ],
  },
  {
    path: "/feestverhuur-zwolle",
    label: "Feestverhuur",
    title: "Feestverhuur in Zwolle",
    seoTitle: "Feestverhuur Zwolle | De Sfeermakers",
    description:
      "Tenten, meubilair, aankleding, licht, geluid en entertainment voor jouw feest in Zwolle. Ontdek de bestaande mogelijkheden en stel je wensen samen.",
    image: tent,
    alt: "Familiefeest met tafels onder een feesttent",
    intro:
      "Van een gezellige tuin tot een buurtplein: de juiste onderdelen maken het verschil. Ontdek feestverhuur en entertainment voor Zwolle en omgeving.",
    event: "tuinfeest",
    note: "Ik heb interesse in feestverhuur in Zwolle.",
    sections: [
      {
        title: "De onderdelen van jouw feest",
        text: "De Sfeermakers biedt een breed overzicht van mogelijkheden. Er staat geen losse productcatalogus met maten of voorraad op de website. Geef aan welke onderdelen je nodig hebt om het concrete aanbod te bespreken.",
        items: [
          {
            title: "Een plek om samen te komen",
            text: "Tenten, overkappingen, meubilair en inrichting.",
          },
          {
            title: "Sfeer en muziek",
            text: "Decoratie, styling, licht, geluid, DJ’s en livemuziek.",
          },
          {
            title: "Eten, drinken en plezier",
            text: "Catering, foodtrucks, bars, kinderentertainment en activiteiten.",
          },
        ],
      },
      {
        title: "Kies wat past bij de gelegenheid",
        text: "Een tuinfeest vraagt om andere keuzes dan een personeelsborrel of kinderfeestje. Begin met de locatie, het aantal gasten en de sfeer die je zoekt. Daarna kun je bepalen of je alleen materialen of ook entertainment en organisatie wilt aanvragen.",
      },
      {
        title: "Praktische informatie verzamelen",
        text: "Bekijk hoeveel ruimte beschikbaar is en hoe de locatie bereikbaar is. Vermeld wensen rond plaatsing en de begin- en eindtijd. Prijzen, beschikbaarheid en eventuele bezorg- of opbouwafspraken worden niet op deze pagina toegezegd.",
      },
      {
        title: "Van keuze naar aanvraag",
        text: "Kies je evenementtype, selecteer de gewenste onderdelen en voeg je praktische gegevens toe in het bestaande formulier. Ook Volledige organisatie en ‘Ik weet het nog niet, denk met mij mee’ zijn keuzes als je wilt bespreken wat er nodig is.",
      },
    ],
    highlights: [
      "Tenten en overkappingen",
      "Tafels, stoelen en inrichting",
      "Licht, geluid en decoratie",
      "Catering en foodtrucks",
    ],
    gallery: [
      { src: tent, alt: "Feesttent met tafels" },
      { src: garden, alt: "Tuinfeest met lichtsnoeren" },
      { src: party, alt: "Gedekte feesttafel" },
      { src: foodtruck, alt: "Foodtruck op een plein" },
    ],
    faq: [
      {
        question: "Kan ik alleen bepaalde onderdelen aanvragen?",
        answer:
          "Ja, je kunt zelf meerdere gewenste onderdelen selecteren in het formulier. Je hoeft niet alle aangeboden diensten te kiezen.",
      },
      {
        question: "Waar vind ik huurprijzen en voorraad?",
        answer:
          "Er is nog geen bevestigde openbare prijslijst of voorraadweergave. Vermeld je wensen, locatie en datum om dit te bespreken.",
      },
      {
        question: "Wat als ik nog niet weet wat ik nodig heb?",
        answer:
          "In de dienstenstap kun je Ik weet het nog niet, denk met mij mee kiezen. Je mag die stap ook overslaan.",
      },
    ],
  },
  {
    path: "/buurtfeest-organiseren-zwolle",
    label: "Buurt- en straatfeesten",
    title: "Buurtfeest organiseren in Zwolle",
    seoTitle: "Buurtfeest organiseren Zwolle | De Sfeermakers",
    description:
      "Een buurt- of straatfeest in Zwolle organiseren? Ontdek tenten, foodtrucks, muziek en kinderactiviteiten en geef je plannen door aan De Sfeermakers.",
    image: street,
    alt: "Buren aan lange tafels tijdens een straatfeest met slingers",
    intro:
      "Samen aan tafel, kinderen die spelen en buren die elkaar ontmoeten. Geef jouw plannen voor een gezellig buurt- of straatfeest in Zwolle en omgeving door.",
    event: "buurtfeest",
    note: "Ik wil een buurt- of straatfeest organiseren in Zwolle.",
    sections: [
      {
        title: "Een feest voor de hele buurt",
        text: "Begin met wat de buurt graag samen wil doen: een borrel, eten aan lange tafels of een middag met muziek en spelletjes. Een helder idee helpt bij het kiezen van materialen en entertainment.",
        items: [
          {
            title: "Samen eten en drinken",
            text: "Denk aan een foodtruck, catering, tafels en een bar of drankvoorziening.",
          },
          {
            title: "Spelen en ontmoeten",
            text: "Kinderentertainment, een springkussen en activiteiten kunnen onderdeel zijn van je wensen.",
          },
          {
            title: "Sfeer op het plein of in de straat",
            text: "Vraag naar tenten, verlichting, geluid en feestelijke aankleding.",
          },
        ],
      },
      {
        title: "Maak samen een praktisch overzicht",
        text: "Bespreek met de organisatoren het verwachte aantal bezoekers, de plek, de beschikbare ruimte en het budget. Verdeel ook de taken voor communicatie en toezicht. Geef in je aanvraag aan waar je ondersteuning bij zoekt.",
      },
      {
        title: "Controleer het gebruik van de locatie",
        text: "Bij een feest in de openbare ruimte is het verstandig bij de gemeente te controleren of toestemming, een melding of vergunning nodig is. Denk ook aan bereikbaarheid, omwonenden, stroom en een alternatief bij slecht weer. De Sfeermakers doet op deze pagina geen toezegging over vergunningen of gemeentelijke toestemming.",
      },
      {
        title: "Zo start je jouw aanvraag",
        text: "Kies Buurt- / straatfeest als evenementtype en beschrijf je plannen. Selecteer de gewenste diensten en geef de locatie en datum door als je die al weet. Het bestaande formulier helpt je alle wensen overzichtelijk te verzamelen.",
      },
    ],
    highlights: [
      "Lange tafels en tenten",
      "Foodtruck of buffet",
      "Muziek voor de buurt",
      "Activiteiten voor kinderen",
    ],
    gallery: [
      { src: street, alt: "Buren aan lange tafels" },
      { src: foodtruck, alt: "Foodtruck met bezoekers" },
      { src: braderie, alt: "Marktkraampjes" },
      { src: festival, alt: "Dorpsband speelt" },
    ],
    faq: [
      {
        question: "Kan ik een buurtfeest in het formulier aangeven?",
        answer:
          "Ja. Kies het evenementtype Buurt- / straatfeest en beschrijf je plannen bij de opmerkingen.",
      },
      {
        question: "Welke onderdelen kan ik combineren?",
        answer:
          "Je kunt onder andere tenten, meubilair, foodtrucks, muziek en kinderentertainment als wensen opnemen. De concrete combinatie moet worden afgestemd.",
      },
      {
        question: "Regelt De Sfeermakers een vergunning?",
        answer:
          "Dat is niet bevestigd. Controleer zelf bij de gemeente welke regels gelden en bespreek welke ondersteuning je zoekt.",
      },
    ],
  },
];
