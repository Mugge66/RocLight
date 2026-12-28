"use strict";
{
 const translations=[
  ["Plan stops and choose tracks","The assistant helps you plan a trip over existing Rocrail routes. Choose the tracks each train may use and set the wait at each stop.","Plan your first trip",
   "Open Assistant → Routes and timetables (3.16.0). Choose a train, check its starting block and select a destination.",
   "In Quick start → Allowed tracks (3.16.2), tick the tracks this train may use, including for through traffic. Save your selection to reuse it.",
   "At Departure (3.16.1), tick each stop and enter model minutes. Leave a station unchecked to pass through. Review the updated times.",
   "Save locally before transferring to Rocrail. The plan fixes the tracks chosen now. Rocrail handles reservations. Transferring does not start the train."],
  ["Halte und Gleise planen","Der Assistent nutzt vorhandene Rocrail-Fahrstraßen. Wähle die erlaubten Gleise je Zug und die Aufenthaltsdauer je Halt.","Erste Fahrt planen",
   "Öffne Assistent → Routen und Fahrpläne (3.16.0). Wähle einen Zug, prüfe den Startblock und wähle das Ziel.",
   "Markiere im Schnellstart unter Erlaubte Gleise (3.16.2) auch die Gleise für Durchfahrten. Speichere die Auswahl für diesen Zug.",
   "Markiere unter Abfahrt (3.16.1) die Halte und gib Modellminuten ein. Ohne Haken fährt der Zug durch. Prüfe die neuen Zeiten.",
   "Speichere lokal vor der Übertragung. Die Gleise sind im Plan festgelegt. Rocrail übernimmt die Reservierungen. Die Übertragung startet keinen Zug."],
  ["Choisir les arrêts et les voies","L’assistant utilise les itinéraires existants de Rocrail. Choisissez les voies autorisées par train et la durée de chaque arrêt.","Préparer un premier trajet",
   "Ouvrez Assistant → Trajets et horaires (3.16.0). Choisissez un train, vérifiez son canton de départ et sélectionnez la destination.",
   "Dans le démarrage rapide, ouvrez Voies autorisées (3.16.2). Cochez les voies utilisables, y compris pour le passage sans arrêt. Enregistrez ce choix pour le train.",
   "Dans Départ (3.16.1), cochez les arrêts et indiquez les minutes du réseau. Sans coche, le train passe sans arrêt. Vérifiez les horaires.",
   "Enregistrez localement avant le transfert. Les voies restent fixes dans le trajet. Rocrail gère les réservations. Le transfert ne démarre pas le train."],
  ["Vælg ophold og spor","Assistenten bruger de eksisterende togveje i Rocrail. Vælg de spor, hvert tog må bruge, og bestem opholdstiden ved hvert stop.","Planlæg din første tur",
   "Åbn Assistent → Ruter og køreplaner (3.16.0). Vælg et tog, kontrollér startblokken, og vælg destination.",
   "Åbn Tilladte spor i hurtigplanlægningen (3.16.2). Markér de spor, toget må bruge, også ved gennemkørsel. Gem valget for toget, hvis det skal huskes.",
   "Under Afgang (3.16.1) kan du markere hvert stop og angive modelminutter. Uden flueben planlægges gennemkørsel. Kontrollér de nye tider.",
   "Gem lokalt før overførsel. Sporene ligger fast i den gemte plan. Rocrail håndterer reservationer. Overførsel starter ikke toget."],
  ["Välj uppehåll och spår","Assistenten använder befintliga tågvägar i Rocrail. Välj tillåtna spår per tåg och tid för varje uppehåll.","Planera första resan",
   "Öppna Assistent → Rutter och tidtabeller (3.16.0). Välj tåg, kontrollera startblocket och välj destination.",
   "Öppna Tillåtna spår i snabbstarten (3.16.2). Markera spår även för genomfart. Spara valet för tåget.",
   "Under Avgång (3.16.1) markerar du stoppen och anger modellminuter. Utan markering passerar tåget. Kontrollera tiderna.",
   "Spara lokalt före överföring. Spåren är fasta i planen. Rocrail sköter reservationer. Överföringen startar inte tåget."],
  ["Haltes en sporen kiezen","De assistent gebruikt bestaande rijwegen in Rocrail. Kies de toegestane sporen per trein en de wachttijd per halte.","Plan je eerste rit",
   "Open Assistent → Routes en dienstregelingen (3.16.0). Kies een trein, controleer het startblok en kies de bestemming.",
   "Open Toegestane sporen in de snelstart (3.16.2). Vink ook de sporen voor doorgaand verkeer aan. Sla de keuze voor deze trein op.",
   "Vink bij Vertrek (3.16.1) de haltes aan en vul modelminuten in. Zonder vinkje rijdt de trein door. Controleer de tijden.",
   "Sla lokaal op voor de overdracht. De sporen liggen vast in de planning. Rocrail regelt de reserveringen. De overdracht start de trein niet."]
 ];
 translations.push([...translations[5]]);
 const keys=["planningTitle","planningIntro","planningLink","planTrain","planTracks","planStops","planSave"];
 keys.forEach((key,i)=>{words[key]=help.words[key]=translations.map(row=>row[i]);});
 for(const [tag,key] of [["v3.16.2","planTracks"],["v3.16.1","planStops"],["v3.16.0","planTrain"]]){
  words[tag]=words[key].map(text=>text.replace(/ \(3\.16\.[012]\)/,""));
 }
 words.topics=words.topics.map(t=>t.replace("17","18"));
 help.topics.push([keys[0],...keys.slice(3)]);
}
