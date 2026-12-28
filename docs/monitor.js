"use strict";
const trainMonitorText=[
 [
  "Train monitoring",
  "Zugüberwachung",
  "Suivi des trains",
  "Togovervågning",
  "Tågövervakning",
  "Treinbewaking"
 ],
 [
  "60 of 60 sections recorded",
  "60 von 60 Abschnitten erfasst",
  "60 tronçons enregistrés sur 60",
  "60 af 60 strækninger registreret",
  "60 av 60 sträckor registrerade",
  "60 van 60 trajectmetingen opgeslagen"
 ],
 [
  "On one physical layout, RocLight 3.15.5 recorded all 20 sections on each of three round trips. No measurements were rejected. Version 3.15.6 reproduced all 60 from the logs.",
  "Auf einer Modellbahn erfasste RocLight 3.15.5 auf drei Rundfahrten jeweils alle 20 Abschnitte. Keine Messung wurde verworfen. Version 3.15.6 reproduzierte alle 60 anhand der Protokolle.",
  "Sur un réseau miniature, RocLight 3.15.5 a enregistré 20 tronçons par trajet sur trois circuits complets. Aucune mesure rejetée. La version 3.15.6 a reproduit les 60 mesures à partir des journaux.",
  "På ét fysisk anlæg registrerede RocLight 3.15.5 alle 20 strækninger på hver af tre rundture. Ingen målinger blev afvist. Version 3.15.6 genskabte alle 60 ved afspilning af logfilerne.",
  "På en fysisk modelljärnväg registrerade RocLight 3.15.5 alla 20 sträckor på var och en av tre rundturer. Inga mätningar avvisades. Version 3.15.6 återskapade alla 60 från loggarna.",
  "Op één modelbaan registreerde RocLight 3.15.5 tijdens drie rondritten telkens alle 20 trajecten. Geen enkele meting werd afgewezen. Versie 3.15.6 reproduceerde alle 60 metingen uit de logbestanden."
 ],
 [
  "How to check learning",
  "Lernfortschritt prüfen",
  "Vérifier l’apprentissage",
  "Sådan følger du indlæringen",
  "Följ inlärningen",
  "De voortgang bekijken"
 ],
 [
  "Open Timetables → Traffic Centre → Train monitor. Check for Active and Auto stop OFF. Keep Timetables open or running in the background. Supervise the layout.",
  "Öffnen Sie Fahrpläne → Verkehrszentrale → Train monitor. Prüfen Sie Active und Auto stop OFF. Lassen Sie die Fahrpläne im Hintergrund geöffnet und beaufsichtigen Sie die Anlage.",
  "Ouvrez les horaires, puis le centre de trafic et Train monitor. Vérifiez Active et Auto stop OFF. Gardez les horaires ouverts en arrière-plan et surveillez le réseau.",
  "Åbn Køreplaner → Trafikcentral → Togovervågning. Kontrollér Aktiv og Autostop OFF. Lad Køreplaner være åben eller køre i baggrunden. Hold opsyn med anlægget.",
  "Öppna tidtabellerna, trafikcentralen och Train monitor. Kontrollera Active och Auto stop OFF. Låt tidtabellerna köras i bakgrunden och håll uppsikt över anläggningen.",
  "Open de dienstregelingen, de verkeerscentrale en Train monitor. Controleer Active en Auto stop OFF. Laat de dienstregelingen op de achtergrond open en houd toezicht op de baan."
 ],
 [
  "Run the same train in automatic mode three times in the same direction. Select it in Measurements by section. Running time and the interval from entry to confirmation are learned separately.",
  "Lassen Sie denselben Zug dreimal automatisch in derselben Richtung fahren. Wählen Sie ihn unter Measurements by section. Fahrzeit und Zeit von der Einfahrt bis zur Bestätigung werden getrennt erlernt.",
  "Faites circuler le même train trois fois en mode automatique dans le même sens. Sélectionnez-le dans Measurements by section. Le temps de parcours et le délai entre entrée et confirmation sont mesurés séparément.",
  "Kør det samme tog tre gange i samme retning med automatik. Vælg toget og åbn Målinger pr. strækning. Køretid og tiden fra indkørsel til blokbekræftelse læres hver for sig.",
  "Kör samma tåg tre gånger i samma riktning med automatik. Välj tåget och öppna Measurements by section. Körtid och tid från infart till bekräftelse mäts separat.",
  "Laat dezelfde trein drie keer automatisch in dezelfde richting rijden. Selecteer de trein en open Measurements by section. Rijtijd en de tijd tussen binnenkomst en bevestiging worden apart gemeten."
 ],
 [
  "From 3.15.6, filter for profiles still learning. 2/3 means one more valid sample is needed. Yellow and red limits are in real seconds. Check the event history for rejected samples.",
  "Ab 3.15.6 können Sie nach unvollständigen Profilen filtern. Bei 2/3 fehlt noch eine gültige Messung. Gelbe und rote Grenzen gelten in Echtsekunden. Das Protokoll zeigt verworfene Messungen.",
  "Dès la version 3.15.6, filtrez les profils en apprentissage. À 2/3, il manque une mesure valide. Les seuils jaune et rouge sont en secondes réelles. Consultez le journal pour les rejets.",
  "Fra 3.15.6 kan du filtrere på profiler under indlæring. 2/3 betyder, at der mangler én gyldig måling. Gul og rød grænse vises i virkelige sekunder. Se afvisninger i hændelsesloggen.",
  "Från 3.15.6 kan du filtrera fram profiler under inlärning. Vid 2/3 saknas en giltig mätning. Gula och röda gränser visas i verkliga sekunder. Se avvisade mätningar i händelseloggen.",
  "Vanaf 3.15.6 kun je filteren op profielen die nog leren. Bij 2/3 ontbreekt één geldige meting. De gele en rode grenzen staan in echte seconden. Het logboek toont afgewezen metingen."
 ]
];
const [monitorTitle,monitorResult,monitorTest,monitorLink,...monitorSteps]=trainMonitorText;
Object.assign(words,{monitorTitle,monitorResult,monitorTest,monitorLink});
words.topics=words.topics.map(t=>t.replace("16","17"));
const monitorKeys=monitorSteps.map((step,i)=>{
 const key="trainStep"+i;
 help.words[key]=step;
 return key;
});
help.words.monitorTitle=monitorTitle;
help.topics.push(["monitorTitle",...monitorKeys]);
