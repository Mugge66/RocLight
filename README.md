# RocLight til Windows

RocLight lader Philips Hue følge modeluret i Rocrail. Se døgnets farver og lysstyrke på en graf, vælg separate dag- og natlamper, og afspil hele døgnet på 60 sekunder.

**[Hent den nyeste udgave til Windows x64](https://github.com/Mugge66/RocLight/releases/latest)**

Vælg ZIP-filen med navnet **RocLight-…-Windows-x64.zip** under Assets. Pak den ud i en ny mappe, og åbn **RocLight.exe**. Dansk vejledning findes i **Start-her.txt**. .NET følger med. Programmet er ikke Authenticode-signeret.

## Kom i gang

1. Åbn **Opsætning → Rocrail**. Angiv Rocrail-server og port. Standard er 127.0.0.1 og 8051. Brug standardkurven eller vælg en XML-fil med en farvetabel på 48 punkter.
2. Vælg **Hue Bridge**. Indtast bridgens lokale IPv4-adresse. Tryk på den store knap på bridgen og vælg **Par med Hue Bridge** inden 30 sekunder. Programmet henter selv adgangsnøglen.
3. Vælg **Lamper** og tildel hver farvelampe Dag, Nat eller Fra. Gem opsætningen. Slå anden automatisk styring af de samme lamper fra.
4. Start modeluret og vælg **Start styring**. Når testknappen viser Hue, følger lamperne testen. Viser den Skærm, ændrer testen kun grafikken.

## Opdateringer

Fra version 2.2.0 tjekker RocLight GitHub ved opstart. Klik på versionsknappen for at tjekke igen eller hente en nyere udgave. RocLight kontrollerer opdateringsoplysningernes digitale signatur og ZIP-filens SHA-256. Luk programmet, pak den nye fil ud, og start den nye RocLight.exe.

Indstillinger og Hue-adgangsnøgle bliver på pc'en. GitHub modtager en almindelig webforespørgsel med RocLight-versionen. Rocrail og Hue kan fortsætte lokalt uden internet.

Dette lager indeholder Windows-udgivelser og vejledning. Filen latest.json bruges af opdateringsfunktionen.
