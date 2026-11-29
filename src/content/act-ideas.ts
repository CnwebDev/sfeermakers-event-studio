import img_verhalenverzamelaars from "@/assets/ideas/verhalenverzamelaars.jpg";
import img_lied_van_jouw_leven from "@/assets/ideas/lied-van-jouw-leven.jpg";
import img_ceremoniemeester from "@/assets/ideas/ceremoniemeester.jpg";
import img_ober_geen_ober from "@/assets/ideas/ober-geen-ober.jpg";
import img_improvisatie from "@/assets/ideas/improvisatie.jpg";
import img_levend_standbeeld from "@/assets/ideas/levend-standbeeld.jpg";
import img_complimentenpost from "@/assets/ideas/complimentenpost.jpg";
import img_verhaal_van_ons from "@/assets/ideas/verhaal-van-ons.jpg";
import img_toekomstvoorspeller from "@/assets/ideas/toekomstvoorspeller.jpg";
import img_werkvloer from "@/assets/ideas/werkvloer.jpg";
import img_awards from "@/assets/ideas/awards.jpg";
import img_keuzeshow from "@/assets/ideas/keuzeshow.jpg";
import img_wonderlijke_koffer from "@/assets/ideas/wonderlijke-koffer.jpg";
import img_generaties from "@/assets/ideas/generaties.jpg";
import img_tijdmachine from "@/assets/ideas/tijdmachine.jpg";
import persoonlijk from "@/assets/ideas/persoonlijk.jpg";
import humor from "@/assets/ideas/humor.jpg";
import verbinding from "@/assets/ideas/verbinding.jpg";
import bedrijven from "@/assets/ideas/bedrijven.jpg";
import familie from "@/assets/ideas/familie.jpg";

export type IdeaTheme = { slug: string; name: string; image: string; imageAlt: string };
export type ActIdea = { title: string; image: string; text: string; occasions: string[]; theme: string };

export const ideaThemes: IdeaTheme[] = [
  { slug: "persoonlijk", name: "Persoonlijke acts & ontmoetingen", image: persoonlijk, imageAlt: "Een dichter typt ter plekke een persoonlijk gedicht voor een gast" },
  { slug: "humor", name: "Humor, typetjes & verrassingsacts", image: humor, imageAlt: "Een komische inspecteur met klembord test lachende feestgasten" },
  { slug: "verbinding", name: "Verbinding & warme beleving", image: verbinding, imageAlt: "Een acteur deelt oude foto's uit een koffer met senioren" },
  { slug: "bedrijven", name: "Interactieve acts voor bedrijven", image: bedrijven, imageAlt: "Twee acteurs presenteren een grappig bedrijfsjournaal voor collega's" },
  { slug: "familie", name: "Familie, kinderen & generaties", image: familie, imageAlt: "Een mobiel poppentheater op een tuinfeest met kinderen en grootouders" },
];

export const actIdeas: ActIdea[] = [
  { theme: "persoonlijk", title: "De Woordkunstenaar", image: persoonlijk, text: "Een dichter of schrijver maakt ter plekke een persoonlijk gedichtje, gebaseerd op een kort gesprek met de gast. Een tastbare herinnering om mee naar huis te nemen.", occasions: ["Familiefeesten", "Bruiloften", "Bedrijfsevenementen"] },
  { theme: "persoonlijk", title: "De Verhalenverzamelaars", image: img_verhalenverzamelaars, text: "Twee acteurs verzamelen grappige, ontroerende en bijzondere verhalen van gasten. Later op de avond brengen ze die samen in een verrassende voorstelling over het gezelschap.", occasions: ["Jubilea", "Familiedagen", "Afscheidsfeesten"] },
  { theme: "persoonlijk", title: "Het Lied van Jouw Leven", image: img_lied_van_jouw_leven, text: "Een muzikant maakt een persoonlijk lied over een jarige, jubilaris of collega. Gasten leveren vooraf anekdotes aan, die op humoristische of ontroerende wijze worden verwerkt.", occasions: ["Verjaardagen", "Jubilea", "Pensioen"] },
  { theme: "persoonlijk", title: "De Ceremoniemeester met een Twist", image: img_ceremoniemeester, text: "Een acteur begeleidt het programma als bijzondere ceremoniemeester. Met humor, improvisatie en kleine verrassingen verbindt hij de onderdelen van de dag.", occasions: ["Bedrijfsfeesten", "Bruiloften", "Jubilea"] },
  { theme: "humor", title: "De Ober die Geen Ober Is", image: img_ober_geen_ober, text: "Een ogenschijnlijk gewone ober blijkt steeds vreemdere opmerkingen te maken en situaties te creëren. De gasten ontdekken langzaam dat ze onderdeel zijn van een theateract.", occasions: ["Diners", "Bedrijfsfeesten", "Familiebijeenkomsten"] },
  { theme: "humor", title: "De Feestinspecteurs", image: humor, text: "Twee bloedserieuze inspecteurs komen controleren of het feest aan alle officiële gezelligheidseisen voldoet. Ze onderwerpen gasten aan absurde, vrolijke tests.", occasions: ["Bedrijfsfeesten", "Open dagen", "Familiefeesten"] },
  { theme: "humor", title: "De Improvisatiecarrousel", image: img_improvisatie, text: "Korte sketches ontstaan uit suggesties van het publiek. De spelers gebruiken herkenbare situaties uit de familie of organisatie en maken daar ter plekke theater van.", occasions: ["Bedrijven", "Familiedagen", "Personeelsfeesten"] },
  { theme: "humor", title: "Het Levende Standbeeld met Geheimen", image: img_levend_standbeeld, text: "Een stilstaand personage komt onverwacht tot leven en vertelt bezoekers een grappig geheim, geeft een opdracht of deelt een bijzondere boodschap.", occasions: ["Festivals", "Recepties", "Open dagen"] },
  { theme: "verbinding", title: "De Complimentenpost", image: img_complimentenpost, text: "Gasten schrijven anoniem iets aardigs over elkaar. Twee theatrale postbodes bezorgen de complimenten gedurende het evenement, eventueel met een korte persoonlijke voordracht.", occasions: ["Bedrijven", "Familiefeesten", "Bruiloften"] },
  { theme: "verbinding", title: "De Herinneringenkoffer", image: verbinding, text: "Een acteur opent een koffer vol voorwerpen, muziek en verhalen van vroeger. De aanwezigen worden uitgenodigd om herinneringen te delen.", occasions: ["Zorginstellingen", "Familiefeesten", "Seniorenmiddagen"] },
  { theme: "verbinding", title: "Het Verhaal van Ons", image: img_verhaal_van_ons, text: "Een voorstelling op maat over de geschiedenis van een familie, vereniging of bedrijf. Met herkenbare gebeurtenissen, humor en mooie herinneringen.", occasions: ["Familiejubilea", "Bedrijfsjubilea", "Verenigingen"] },
  { theme: "verbinding", title: "De Toekomstvoorspeller", image: img_toekomstvoorspeller, text: "Een charmant, licht absurd personage voorspelt op humoristische wijze de toekomst van gasten, teams of families. Geen serieuze waarzeggerij, maar vrolijke improvisatie.", occasions: ["Bedrijfsfeesten", "Festivals", "Recepties"] },
  { theme: "bedrijven", title: "De Werkvloer op de Planken", image: img_werkvloer, text: "Acteurs spelen herkenbare situaties uit de organisatie: vergaderingen, communicatieproblemen, klantcontact of samenwerking. Medewerkers bepalen hoe de scènes verdergaan.", occasions: ["Teamdagen", "Congressen", "Organisatieontwikkeling"] },
  { theme: "bedrijven", title: "De Onverwachte Awards", image: img_awards, text: "Een feestelijke prijsuitreiking voor bijzondere eigenschappen van medewerkers. Denk aan de 'Eeuwige Optimist', de 'Rustbrenger' of de 'Kampioen Oplossingen'.", occasions: ["Personeelsfeesten", "Teamdagen", "Jubilea"] },
  { theme: "bedrijven", title: "Het Bedrijfsjournaal", image: bedrijven, text: "Twee acteurs presenteren een hilarisch nieuwsprogramma over het bedrijf, met interviews, fictieve reportages en herkenbare gebeurtenissen.", occasions: ["Jaarafsluitingen", "Jubilea", "Personeelsfeesten"] },
  { theme: "bedrijven", title: "De Grote Keuzeshow", image: img_keuzeshow, text: "Een interactieve voorstelling waarin het publiek keuzes maakt over herkenbare dilemma's. De acteurs spelen de gevolgen direct uit, van hilarisch tot verrassend leerzaam.", occasions: ["Teamdagen", "Congressen", "Personeelsbijeenkomsten"] },
  { theme: "familie", title: "De Wonderlijke Koffer", image: img_wonderlijke_koffer, text: "Een bijzonder personage reist met een mysterieuze koffer vol verhalen, voorwerpen en opdrachten. Kinderen helpen om de geheimen van de koffer te ontdekken.", occasions: ["Familiedagen", "Kinderfeesten", "Festivals"] },
  { theme: "familie", title: "Generaties in de Spotlight", image: img_generaties, text: "Een presentator laat grootouders, ouders en kinderen op speelse wijze ontdekken wat ze van elkaar weten. Met muziek, oude gebruiken en grappige generatieverschillen.", occasions: ["Familiedagen", "Jubilea", "Zorginstellingen"] },
  { theme: "familie", title: "Het Reizende Mini-Theater", image: familie, text: "Een klein mobiel theater dat op verschillende plekken korte voorstellingen speelt. Elke voorstelling is anders en kan worden aangepast aan het thema van het feest.", occasions: ["Tuinfeesten", "Festivals", "Familiedagen"] },
  { theme: "familie", title: "De Tijdmachine", image: img_tijdmachine, text: "Een muzikale theaterreis door de jaren 50, 60, 70 en 80. Met liedjes, herkenbare scènes en verhalen waarbij het publiek actief mee kan doen.", occasions: ["Zorginstellingen", "Seniorenfeesten", "Familie-evenementen"] },
];
