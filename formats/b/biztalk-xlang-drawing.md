---
id: biztalk-xlang-drawing
name: "BizTalk XLANG schedule drawing (SKV)"
also_known_as: ["SKV", "XLANG schedule drawing"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["skv"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2001"
date_basis: "sourced limit: [Microsoft BizTalk Server 2000 documented](https://archive.org/details/microsoftbiztalk00micr), 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# BizTalk XLANG schedule drawing (SKV)

Flow diagrams of business processes, drawn in the Orchestration Designer of BizTalk Server 2000. The designer is built on Visio 2000. It turns the drawing into a second file, `.skx`, that the server runs.

## How to recognise it

No first bytes are known. The ending is the only sign.

The `.skx` file made from the drawing is XML text, not a picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BizTalk Orchestration Designer (Microsoft) | draws the diagrams and turns them into `.skx` |

## Documentation

- [Microsoft's book on BizTalk Server 2000](https://archive.org/details/microsoftbiztalk00micr), 2001: drawings, `.skv` and `.skx`
- [Another book on BizTalk Server 2000](https://archive.org/details/biztalkserver2000000chen), 2003: only the Orchestration Designer can use `.skv`

## Samples

From the disc of BizTalk Server 2002, folder `PROGRAM FILES/Microsoft BizTalk Server/SDK`, which has 42 of these drawings:

- [`XLANG Samples/Schedule Throttling/ThrottlingSample.skv`](https://archive.org/download/X08-56350/BTS2002DEV_EN.iso/PROGRAM%20FILES%2FMicrosoft%20BizTalk%20Server%2FSDK%2FXLANG%20Samples%2FSchedule%20Throttling%2FThrottlingSample.skv) (158,720 bytes)
- [`XLANG Samples/QueueListener/ListenerApp/ClientApp.skv`](https://archive.org/download/X08-56350/BTS2002DEV_EN.iso/PROGRAM%20FILES%2FMicrosoft%20BizTalk%20Server%2FSDK%2FXLANG%20Samples%2FQueueListener%2FListenerApp%2FClientApp.skv) (167,424 bytes)
- [`Messaging Samples/SOC/Schedule/RequestResponse.skv`](https://archive.org/download/X08-56350/BTS2002DEV_EN.iso/PROGRAM%20FILES%2FMicrosoft%20BizTalk%20Server%2FSDK%2FMessaging%20Samples%2FSOC%2FSchedule%2FRequestResponse.skv) (175,616 bytes)
- [`Messaging Samples/BTSAppIntegration/VB/source.skv`](https://archive.org/download/X08-56350/BTS2002DEV_EN.iso/PROGRAM%20FILES%2FMicrosoft%20BizTalk%20Server%2FSDK%2FMessaging%20Samples%2FBTSAppIntegration%2FVB%2Fsource.skv) (178,688 bytes)

## Original software

- BizTalk Server 2000, April 2001: [Developer Edition](https://archive.org/details/X08-20333), [Standard Edition](https://archive.org/details/X08-20316), [Enterprise Edition](https://archive.org/details/X08-20324)
- [BizTalk Server 2000, early version for a conference in 2000](https://archive.org/details/bts-pdc-microsoft-biz-talk-server-2000-pdc-pre-release)
- [Resource CD for BizTalk Server 2000](https://archive.org/details/ms-biztalk2000-rescd-v1)
- [Visio 2000 Standard SR-1](https://archive.org/details/X06-25080): the designer needs Visio 2000
- [BizTalk Server 2002, version for development and test](https://archive.org/details/X08-56350)

## Related formats

- [Visio](../v/visio.md): the program that the designer is built on

## Technical specification

Not known. Whether the file is a Visio drawing with another ending was not checked.

## Open questions and notes

None recorded yet.

## Sources

- [Microsoft's book on BizTalk Server 2000](https://archive.org/details/microsoftbiztalk00micr)
- [Another book on BizTalk Server 2000](https://archive.org/details/biztalkserver2000000chen)
