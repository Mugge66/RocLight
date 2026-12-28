# RocLight til Windows

RocLight lader lys, vejr og lyd følge Rocrail, computerens ur eller et selvstændigt modelur. Se døgnets farver og lysstyrke på en graf, vælg separate dag- og natlamper, og afspil hele døgnet på 60 sekunder.

**[Besøg hjemmesiden og læs vejledningen](https://mugge66.github.io/RocLight/)** · **[Hent den nyeste udgave til Windows x64](https://github.com/Mugge66/RocLight/releases/latest/download/RocLight-Setup-x64.msi)**

Luk RocLight, åbn MSI-filen, og vælg **Install**. Åbn RocLight fra Start-menuen eller skrivebordet. [Hent alternativt den portable ZIP-fil](https://github.com/Mugge66/RocLight/releases/latest/download/RocLight-Windows-x64.zip). Dansk vejledning findes i **Start-her.txt**. .NET følger med. Programmet er ikke Authenticode-signeret.

Se [alle udgivelser](https://github.com/Mugge66/RocLight/releases). Fra version 2.31.0 åbner F1 vejledningen i RocLight.

## Nyt i [RocLight 3.16.2](https://github.com/Mugge66/RocLight/releases/tag/v3.16.2)

RocLight kan nu hjælpe dig fra valg af tog til en færdig køreplan i Rocrail. Du kan også følge tog på anlægskortet, se flere stationstavler samtidig og bruge målte køretider i planlægningen.

1. **Åbn Assistent → Ruter og køreplaner** (Assistant → Routes and timetables). Vælg et tog, og kontrollér startblokken. Assistenten fra 3.16.0 hjælper også med forbindelse, perroner, trafikgrupper, stationstavler og fejlfinding.
2. **Vælg destination og tilladte spor.** I 3.16.2 kan du gemme et sporvalg pr. tog i Quick start. Valget gælder også gennemkørsel. Hvis fx spor 1 og 2 er tilladt, og spor 1 er optaget, kan RocLight vælge spor 2, hvis det er ledigt og passer til ruten.
3. **Vælg ophold.** Fra 3.16.1 kan du sætte flueben ved hvert ønsket stop og angive tiden i modelminutter. Uden flueben planlægges gennemkørsel. Kontrollér de genberegnede tider.
4. **Gem lokalt og gennemgå planen**, før du eventuelt overfører den til Rocrail. Overførsel starter ikke toget.

RocLight bruger eksisterende lokaliteter og togveje i Rocrail. Sporvalget sker ved planlægningen. Den gemte køreplan har faste blokke, og Rocrail håndterer reservationer. Hvis et spor senere bliver optaget, skifter den gemte plan ikke automatisk perron.

[Se trin for trin på hjemmesiden](https://mugge66.github.io/RocLight/#planningGuide)

## Tidligere versioner

### Nyt i 2.20.0

Tryk på **ESP32** i hovedvinduet for at åbne den virtuelle by. Prøv **Test på 60 s** i simulatoren for at se et døgn på skærmen uden at ændre hoveduret eller styre fysiske lamper. Hovedprogrammet kan fortsætte sin normale drift.

Klik på et vindue eller en af de 16 udgange pr. modul. Vælg bygningstype, effekt, lysstyrke, tidsrum, chance og tidsvariation. Samme bygningsnavn og type samler flere rum i én bygning. Opret flere moduler og gem dem lokalt. Enkelte effekter flimrer. Simulatoren viser lysenes adfærd. Der er endnu ingen firmware eller fysisk ESP32-forbindelse.

## Nyt i 2.19.0

Vælg **Opsætning → Ur**. Rocrail er fortsat standard. Computerens ur følger Windows. Det selvstændige modelur har startdato, starttid og hastighed fra 1× til 600×. Ved 60× tager et modeldøgn 24 minutter. Under grafen kan du sætte uret på pause, fortsætte eller starte forfra med ↺. Ved normal lukning gemmes modeltiden og pausetilstanden.

Begge lokale ure fungerer uden Rocrail. Vil du kun bruge vejr og lyd, kan du markere **Kør lyd og vejr uden Hue**, vælge lyde under **Lyd**, gemme og trykke **Start styring**.

## Nyt i 2.18.0

Under **Opsætning → Lydudgang** kan du vælge Windows-standard, computerens højttalere, et USB-lydkort eller en Bluetooth-højttaler tilsluttet i Windows. Vælg **Opdatér liste** efter tilslutning. Prøv **Test venstre** og **Test højre** ved lav lydstyrke. RocLight ændrer ikke Windows’ standardudgang.

Alle fem lyde har egen udgang, placering og bevægelse. Brug **Bevæg vind, fugle og torden** til en hurtig stereotest, og vælg derefter **Test lyd nu** ved en lyd. Husk **Gem**. Flere lydkort kan bruges til forskellige områder. Bluetooth kan give forsinkelse, og separate lydkort er ikke synkroniserede. Brug stereo for at høre bevægelsen.

## Nyt i 2.17.0

Under **Vejr → Regnbyger → Regn på valgte ugedage** kan du vælge mindste og største antal byger pr. dag. RocLight bruger først dagens regnchance. På regndage fordeles et tilfældigt antal byger i det valgte tidsrum med mindst ét modelminuts tørvejr mellem dem. Vælg fx 1–3 mandag og 2–4 lørdag. Ens tal giver et fast antal. Eksisterende planer beholder én byge pr. regndag.

## Nyt i 2.16.0

Vælg **Vejr → Regnbyger → Regn på valgte ugedage**. Brug skyderne til at vælge chancen for én byge på hver markeret ugedag, fx 30 % mandag og 65 % lørdag. Standardværdien er 100 %. Resultatet er det samme for den enkelte modeldato efter genstart. Hele bygen ligger inden for dagens tidsrum. Chancen for torden under en byge indstilles separat under Lyd.

## Nyt i 2.15.0

Vælg **Vejr → Regnbyger → Én byge pr. valgt ugedag**. Markér dagene og angiv et tidsrum for hver, fx mandag 10:00–16:00 og lørdag 18:00–23:00. RocLight vælger et tilfældigt tidspunkt på modeluret, så hele bygen ligger inden for tidsrummet. Brug 24:00 som dagens slutning.

## Nyt i 2.14.0

Vælg **Vejr → Regnbyger → Plan for regnbyger**. Du kan beholde et fast interval, vælge tilfældige tørvejrspauser på 1–168 modeltimer, få én tilfældig byge pr. kalenderuge eller én på hver valgt ugedag. Pausen regnes fra slutningen af en byge til starten af den næste. Under grafen vises fire byger med ugedag, dato, starttid og varighed ved de nye valg.

## Nyt i 2.13.0

Vælg **Vejr → Regnbyger** for gentagne byger eller **Automatisk** for skiftende vejr. Indstil korteste og længste regnbyge i minutter på Rocrail-uret. Standardintervallet er 10–60 minutter. Ens værdier giver en fast varighed. Undervejs viser himlen, hvor mange modelminutter der er tilbage. Vælg **Regn** for vedvarende regn.

## Nyt i 2.12.0

Under **Opsætning → Lyd → Torden** kan du vælge **Chance pr. regnbyge** fra 0 til 100 %. Standardværdien er 30 %. RocLight trækker lod én gang pr. sammenhængende regnbyge. Dag- og natvalget gælder stadig. Vejrtypen Tordenvejr er uafhængig af denne procent.

## Nyt i 2.11.0

Under **Opsætning → Lyd** har alle fem lyde hver sit felt til **Ton ind** og **Ton ud**. Vælg 0–300 virkelige sekunder. 0 slår toningen fra. For fuglesang og fårekyllinger begynder udtoningen ved det valgte stoptidspunkt.

**Tillad også lyn og torden i regnvejr** er slået til som standard under Torden. Dag- og natvalget gælder også i regnvejr. Tordenlyd og fysiske lysglimt på Hue kræver fortsat, at du har aktiveret dem.

## Nyt i 2.10.0

Under **Opsætning → Lyd** kan du vælge start og stop for fuglesang i minutter før eller efter solopgang og for fårekyllinger i minutter før eller efter solnedgang. Klokkeslættene følger den aktive døgnprofil. **(+1)** viser, at lyden stopper næste dag. De tidligere tider er bevaret som standard.

## Nyt i 2.9.1

Under **Opsætning → Lyd → Torden** kan du vælge klassisk torden, fjern rumlen, skarpt knald, dobbelt brag eller rullende torden. **Tilfældig ved hvert lyn** vælger mellem de fem indbyggede lyde. Du kan også vælge din egen lydfil.

Vælg **lyn og torden** kun om dagen, kun om natten eller både dag og nat. Profilens solopgang og solnedgang afgrænser dagen. Valget gælder automatiske lyn, lynknappen og testen på 60 sekunder, både på skærmen og på Hue-pærerne. **Test lyd nu** virker hele døgnet.

## Nyt i 2.8.0

Under **Opsætning → Lyd** kan du aktivere regn, vind, fuglesang, fårekyllinger og torden hver for sig. Brug **Test lyd nu** og justér lydstyrken. Vælg én lokal WAV- eller MP3-fil pr. lyd, eller brug de indbyggede lyde. Lad egne filer ligge på den valgte placering.

Gem og prøv testen på 60 sekunder eller start styring med Rocrails ur. Regn og vind følger nedbøren. Fuglene synger fra 30 minutter før solopgang til tre timer efter. Fårekyllingerne begynder ved solnedgang og fortsætter i fire modeltimer. Regnen dæmper begge. Afstanden til lynet vælges fortsat under **Vejr**.

## Nyt i 2.7.0

**Ét lyn, én tilfældig pære.** Hvert glimt bruger én af de valgte dagslamper, der er online. Natlamper blinker ikke. Den normale døgnbelysning kan stadig bruge en gruppe.

**Vejr → Torden** giver stereolyd via Windows’ standardudgang. Prøv **Test lyd nu** ved lav lydstyrke. Aktivér lyden og gem. Lynknappen og testen på 60 sekunder spiller derefter torden med den valgte afstandsforsinkelse, også ved skærmtest. Ved 2 km er forsinkelsen ca. 5,8 virkelige sekunder. Lyd er som standard deaktiveret.

## Vejrsimulering

Vælg **Vejr** på hovedskærmen for solskin, let skyet, overskyet, regn, tordenvejr eller tåge. **Automatisk** bruger indstillelige sandsynligheder og perioder i modelminutter. Kurven viser lyset med vejrets påvirkning. **Fra** viser den originale profil.

Lyn på Hue er som standard slået fra. Knappen **⚡ Skærm** viser ét glimt i landskabet. **⚡ Hue** udløser et fysisk glimt på dagslamperne. Under tordenvejr kommer lyn automatisk. Hvert lyn vælger en enkelt dagslampe. Nedtællingen viser tiden til torden.

## Nyt i 2.5.0

Under **Opsætning → Profiler → Døgnfarver** kan du vælge **Klar himmel**, **Let overskyet** eller **Gylden solnedgang**. Paletterne bevarer lysstyrke og tidsindstillinger. Vælg **Oprindelige farver** for at vende tilbage.

Træk et punkt vandret for at ændre tidspunktet og lodret for at ændre lysstyrken. Brug venstre og højre pil til minuttrin. Hold Ctrl nede under et vandret træk for at skubbe nabopunkter med. **Nulstil tider** gendanner de oprindelige halve timer.

## Nyt i 2.4.0

Vælg sprog øverst i hovedvinduet. Engelsk er standard. Dansk, tysk, fransk, svensk, nederlandsk og flamsk (Belgien) kan vælges. Under **Lamper** ligger fravalgte enheder nederst i **Ikke i brug**.

Åbn **Settings → Profiles** eller **Opsætning → Profiler**. Vælg Naturligt dagslys, Nordisk sommer, Vinterlys eller Gylden aften. Justér farve og lysstyrke for hver halve time. Vælg mellem lineær overgang, blød kurve, langsom start, langsom afslutning og direkte trin. Gem for at anvende ændringerne. Rocrails egen fil ændres ikke.

## Kom i gang

1. Åbn **Opsætning → Ur**. Ved valg af Rocrail angives server og port. Standard er 127.0.0.1 og 8051. Brug standardkurven eller vælg en XML-fil med en farvetabel på 48 punkter.
2. Vælg **Hue Bridge**. Indtast bridgens lokale IPv4-adresse. Tryk på den store knap på bridgen og vælg **Par med Hue Bridge** inden 30 sekunder. Programmet henter selv adgangsnøglen.
3. Vælg **Lamper** og tildel hver farvelampe Dag, Nat eller Fra. Gem opsætningen. Slå anden automatisk styring af de samme lamper fra.
4. Start modeluret og vælg **Start styring**. Når testknappen viser Hue, følger lamperne testen. Viser den Skærm, ændrer testen kun grafikken.

## Opdateringer

**Fra 2.3.0** spørger RocLight ved opstart, når en ny udgave er tilgængelig. Vælg **Ja** for at hente og installere den og genstarte automatisk. RocLight kontrollerer opdateringsoplysningernes digitale signatur og pakkens SHA-256. Indstillingerne bevares, og aktiv lysstyring genoptages. Vælg **Nej** for at fortsætte som før. Du kan vælge opdateringen senere via knappen under døgnkurven.

Brug en mappe med skriveadgang, og behold navnet **RocLight.exe**. Hvis du har **2.2.0 eller ældre**, skal du én gang hente ZIP-filen, lukke programmet, pakke filen ud i en ny mappe og starte den nye RocLight.exe.

Indstillinger og Hue-adgangsnøgle bliver på pc'en. GitHub modtager en almindelig webforespørgsel med RocLight-versionen. Rocrail og Hue kan fortsætte lokalt uden internet.

Dette lager indeholder Windows-udgivelser og vejledning. Filen latest.json bruges af opdateringsfunktionen.
