# RocLight til Windows

RocLight lader Philips Hue følge modeluret i Rocrail. Se døgnets farver og lysstyrke på en graf, vælg separate dag- og natlamper, og afspil hele døgnet på 60 sekunder.

**[Hent den nyeste udgave til Windows x64](https://github.com/Mugge66/RocLight/releases/latest)**

Vælg ZIP-filen med navnet **RocLight-…-Windows-x64.zip** under Assets. Pak den ud i en ny mappe, og åbn **RocLight.exe**. Dansk vejledning findes i **Start-her.txt**. .NET følger med. Programmet er ikke Authenticode-signeret.

## Nyt i 2.6.0

Vælg **Vejr** på hovedskærmen for solskin, let skyet, overskyet, regn, tordenvejr eller tåge. **Automatisk** bruger indstillelige sandsynligheder og perioder i modelminutter. Kurven viser lyset med vejrets påvirkning. **Fra** viser den originale profil.

Lyn på Hue er som standard slået fra. Knappen **⚡ Skærm** viser ét glimt i landskabet. **⚡ Hue** udløser et fysisk glimt på dagslamperne. Under tordenvejr kommer lyn automatisk. Ved en præcist matchende Hue-gruppe lyner dagslamperne sammen. Ellers lyner én valgt dagslampe. Nedtællingen viser forsinkelsen til et fremtidigt tordensignal. Der afspilles endnu ingen lyd.

## Nyt i 2.5.0

Under **Opsætning → Profiler → Døgnfarver** kan du vælge **Klar himmel**, **Let overskyet** eller **Gylden solnedgang**. Paletterne bevarer lysstyrke og tidsindstillinger. Vælg **Oprindelige farver** for at vende tilbage.

Træk et punkt vandret for at ændre tidspunktet og lodret for at ændre lysstyrken. Brug venstre og højre pil til minuttrin. Hold Ctrl nede under et vandret træk for at skubbe nabopunkter med. **Nulstil tider** gendanner de oprindelige halve timer.

## Nyt i 2.4.0

Vælg sprog øverst i hovedvinduet. Engelsk er standard. Dansk, tysk, fransk, svensk, nederlandsk og flamsk (Belgien) kan vælges. Under **Lamper** ligger fravalgte enheder nederst i **Ikke i brug**.

Åbn **Settings → Profiles** eller **Opsætning → Profiler**. Vælg Naturligt dagslys, Nordisk sommer, Vinterlys eller Gylden aften. Justér farve og lysstyrke for hver halve time. Vælg mellem lineær overgang, blød kurve, langsom start, langsom afslutning og direkte trin. Gem for at anvende ændringerne. Rocrails egen fil ændres ikke.

## Kom i gang

1. Åbn **Opsætning → Rocrail**. Angiv Rocrail-server og port. Standard er 127.0.0.1 og 8051. Brug standardkurven eller vælg en XML-fil med en farvetabel på 48 punkter.
2. Vælg **Hue Bridge**. Indtast bridgens lokale IPv4-adresse. Tryk på den store knap på bridgen og vælg **Par med Hue Bridge** inden 30 sekunder. Programmet henter selv adgangsnøglen.
3. Vælg **Lamper** og tildel hver farvelampe Dag, Nat eller Fra. Gem opsætningen. Slå anden automatisk styring af de samme lamper fra.
4. Start modeluret og vælg **Start styring**. Når testknappen viser Hue, følger lamperne testen. Viser den Skærm, ændrer testen kun grafikken.

## Opdateringer

**Fra 2.3.0** spørger RocLight ved opstart, når en ny udgave er tilgængelig. Vælg **Ja** for at hente og installere den og genstarte automatisk. RocLight kontrollerer opdateringsoplysningernes digitale signatur og pakkens SHA-256. Indstillingerne bevares, og aktiv lysstyring genoptages. Vælg **Nej** for at fortsætte som før. Du kan vælge opdateringen senere via knappen under døgnkurven.

Brug en mappe med skriveadgang, og behold navnet **RocLight.exe**. Hvis du har **2.2.0 eller ældre**, skal du én gang hente ZIP-filen, lukke programmet, pakke filen ud i en ny mappe og starte den nye RocLight.exe.

Indstillinger og Hue-adgangsnøgle bliver på pc'en. GitHub modtager en almindelig webforespørgsel med RocLight-versionen. Rocrail og Hue kan fortsætte lokalt uden internet.

Dette lager indeholder Windows-udgivelser og vejledning. Filen latest.json bruges af opdateringsfunktionen.
