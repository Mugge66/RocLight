# RocLight for Windows

[Dansk vejledning og versionshistorik](README.da.md) · [Website](https://mugge66.github.io/RocLight/) · [User guide](https://mugge66.github.io/RocLight/#guide) · [All releases](https://github.com/Mugge66/RocLight/releases)

RocLight helps you plan train journeys, follow trains on a live layout map and display arrivals and departures on station boards. It also brings your model railway to life with Philips Hue lighting, changing weather and ambient sounds.

**[Download the latest Windows installer (x64)](https://github.com/Mugge66/RocLight/releases/latest/download/RocLight-Setup-x64.msi)** · [Portable ZIP](https://github.com/Mugge66/RocLight/releases/latest/download/RocLight-Windows-x64.zip)

Close RocLight, open the MSI file and choose **Install**. Start RocLight from the Windows Start menu. The installer includes .NET. The Windows package is not Authenticode-signed. RocLight checks GitHub for updates at startup and asks before installing one.

## Plan your first trip with Rocrail

1. **Open Assistant → Routes and timetables** (3.16.0). Pick a train, check its starting block and choose a destination. The assistant also covers connections, stations and platforms, traffic groups, station boards and troubleshooting.
2. **Choose allowed tracks** (3.16.2). In **Quick start → Allowed tracks**, tick the tracks your train may use at each station, including for through traffic. Save your selection to reuse it for that train. If tracks 1 and 2 are allowed and track 1 is occupied, RocLight can choose track 2 if it is free and fits the route.
3. **Set individual stops** (3.16.1). At **Departure**, tick each station where you want the train to stop and enter the dwell time in model minutes. Leave a station unchecked to pass through. Review the updated arrival and departure times.
4. **Save locally** and review the schedule before transferring it to Rocrail. Transferring a schedule does not start the train.

RocLight uses the locations and routes already configured in Rocrail. Track selection happens during planning. The saved schedule uses fixed blocks, and Rocrail handles reservations. If a track becomes occupied later, the saved schedule does not automatically switch platforms.

[Follow the step-by-step guide](https://mugge66.github.io/RocLight/#planningGuide) · [View the 3.16.2 release](https://github.com/Mugge66/RocLight/releases/tag/v3.16.2)

## Explore RocLight

- **Train monitoring** learns journey times for each train and section. Review warnings and measurement history in the Traffic Centre.
- **Station boards** show arrivals and departures across multiple stations. Preview displays on your PC or connect compatible ESP32 boards.
- **Lighting and weather** follow the Rocrail clock, your PC clock or a standalone model clock. Preview a full day in 60 seconds.
- **Sound zones** let you mix rain, wind, thunder, birdsong and crickets across audio outputs.
- **Layout lighting** supports virtual modules and physical controllers. See the [firmware and setup guide](https://mugge66.github.io/RocLight/#pico).

Press **F1** in RocLight for help. The [online guide](https://mugge66.github.io/RocLight/#guide) is available in seven language options.

This repository hosts Windows releases and documentation. Personal layout settings and Hue credentials stay on your PC.
