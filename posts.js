const SITE = {
  naam: "Jouw Naam over Microsoft 365",
  auteur: "Jouw Naam",
  over: `
Ik ben Microsoft 365 Consultant en schrijf korte blogs over slimmer werken met Microsoft 365.

Vul hier je eigen verhaal aan, bijvoorbeeld met je expertise en een link naar [LinkedIn](https://www.linkedin.com).
`
};

// Keuzes in het schrijfformulier. Voeg gerust producten toe.
const PRODUCTEN = ["Copilot", "Teams", "SharePoint", "OneDrive", "Outlook", "Word", "Excel", "PowerPoint", "OneNote", "Forms", "Planner", "Loop", "Power Automate"];

const POSTS = [
{
  titel: "Laat Copilot starten vanuit je eigen document",
  datum: "2025-09-16",
  secties: ["office", "education"],
  producten: ["Copilot", "Word"],
  trefwoorden: ["prompt", "schrijven", "AI"],
  samenvatting: "Met een verwijzing naar een bestaand bestand krijgt Copilot meteen de juiste context.",
  tekst: `
Een algemene prompt geeft vaak een algemeen antwoord. Verwijs daarom naar een bestand waar de informatie al in staat.

1. Open Copilot in Word.
2. Typ je opdracht en gebruik [[/]] om een bestand te zoeken.
3. Beschrijf de doelgroep, de gewenste lengte en de toon.

**Voorbeeld:** Maak op basis van dit bestand een samenvatting van een halve pagina voor collega's zonder voorkennis.

Controleer feiten en cijfers altijd zelf. Voor deze functie heb je een geschikte Copilot-licentie nodig.
`
},
{
  titel: "Even iets zeggen in Teams zonder je microfoon aan te zetten",
  datum: "2025-06-03",
  secties: ["office", "education"],
  producten: ["Teams"],
  trefwoorden: ["vergadering", "sneltoets", "microfoon"],
  samenvatting: "Houd twee toetsen ingedrukt, praat en laat weer los.",
  tekst: `
Sta je gedempt in een vergadering en wil je kort reageren? Houd in Teams voor Windows [[Ctrl+Spatie]] ingedrukt terwijl je praat. Laat je los, dan ben je weer gedempt.

Wil je langer praten? Met [[Ctrl+Shift+M]] zet je de microfoon aan of uit.

Werkt het niet? Controleer dan in de privacy-instellingen van Teams of de sneltoets is ingeschakeld.
`
},
{
  titel: "Kijk opgaven automatisch na met Forms",
  datum: "2025-03-11",
  secties: ["education"],
  producten: ["Forms", "Teams"],
  trefwoorden: ["toets", "nakijken", "feedback"],
  samenvatting: "Maak een quiz met juiste antwoorden, punten en directe feedback.",
  tekst: `
Voor een korte kennischeck hoef je niet alles zelf na te kijken.

1. Maak in Forms een nieuwe **quiz**, geen gewoon formulier.
2. Voeg meerkeuzevragen toe en markeer het juiste antwoord.
3. Geef elke vraag punten.
4. Voeg bij een fout antwoord een korte uitleg toe.

Gebruik je opdrachten in Teams? Dan kun je de quiz daar aan je klas toewijzen. Open vragen beoordeel je nog wel zelf.
`
},
{
  titel: "Zet een oudere versie van je bestand terug",
  datum: "2024-11-19",
  secties: ["office", "education"],
  producten: ["SharePoint", "OneDrive"],
  trefwoorden: ["versiegeschiedenis", "herstellen", "samenwerken"],
  samenvatting: "Met versiegeschiedenis heb je geen bestanden meer nodig die eindigen op definitief-v3.",
  tekst: `
Heeft iemand per ongeluk een alinea verwijderd? Dan kun je meestal terug naar een eerdere versie.

1. Ga in de browser naar het bestand in SharePoint of OneDrive.
2. Open het menu met de drie puntjes.
3. Kies **Versiegeschiedenis**.
4. Bekijk de juiste versie en kies **Herstellen**.

Hoeveel versies beschikbaar zijn, hangt af van de instellingen van je organisatie.
`
},
{
  titel: "Splits namen in Excel zonder formule",
  datum: "2024-09-05",
  secties: ["office"],
  producten: ["Excel"],
  trefwoorden: ["sneltoets", "gegevens", "snel aanvullen"],
  samenvatting: "Geef één voorbeeld en laat Snel aanvullen de rest doen.",
  tekst: `
Heb je een kolom met volledige namen en wil je alleen de voornamen?

1. Typ in de kolom ernaast de eerste voornaam.
2. Selecteer de cel eronder.
3. Druk op [[Ctrl+E]].

Excel herkent het patroon en vult de rest aan. Controleer het resultaat, vooral bij tussenvoegsels en dubbele voornamen.
`
},
{
  titel: "Maak van een e-mail direct een afspraak",
  datum: "2024-05-14",
  secties: ["office"],
  producten: ["Outlook"],
  trefwoorden: ["agenda", "e-mail", "planning"],
  samenvatting: "Sleep een bericht naar je agenda en reserveer meteen tijd.",
  tekst: `
Vraagt een e-mail meer dan een snel antwoord? Plan er dan tijd voor in.

Sleep in klassiek Outlook voor Windows het bericht naar het agendapictogram. Er opent een nieuwe afspraak met de tekst van de e-mail erin. Je kiest alleen nog een datum en tijd.

In andere versies van Outlook kan dit anders werken.
`
}
];
