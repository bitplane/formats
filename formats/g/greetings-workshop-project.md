---
id: greetings-workshop-project
name: "Microsoft Greetings Workshop project"
also_known_as: ["GWP"]
kinds: ["document, catalogue or container"]
extensions: ["gwp"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1997"
date_basis: "sourced limit: the date of the one file that was found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering", "software that opens it"]
---

# Microsoft Greetings Workshop project

Cards, posters and other printed matter made with Microsoft Greetings Workshop, a program for the home. Microsoft made it with the card maker Hallmark.

## How to recognise it

The one file that was found is a Microsoft Compound File. It has a stream `CONTENTS`, which starts with `CHNKINK` and a space. The ending is `.gwp`.

## Versions and variants

| Version of the program | Year |
|---|---|
| 1.0 | announced in September 1996 for October |
| 2.0 and Deluxe 2.0 | announced in October 1997. Deluxe can also make cards for the internet |

The one file comes from version 2.0. Whether version 1.0 writes the same files is not known.

## What opens it

| Program | What it does |
|---|---|
| Microsoft Greetings Workshop (Windows, closed) | the program itself |

## Documentation

No description of the files was found.

- [Microsoft on version 1.0](https://news.microsoft.com/source/1996/09/11/microsoft-and-hallmark-connections-team-up-to-offer-microsoft-greetings-workshop/), 11 September 1996
- [Microsoft on version 2.0](https://news.microsoft.com/source/1997/10/16/microsoft-and-hallmark-connections-announce-new-version-of-greetings-workshop-featuring-new-technology-for-creating-multimedia-greetings-for-the-internet/), 16 October 1997

## Samples

One file, [`TEST1.GWP`](https://archive.org/download/microsoft-greetings-workshop-2.0/Microsoft%20Greetings%20Workshop%202.0.iso/PSS/TEST1.GWP) in the folder `PSS`, is on the CD of version 2.0 below and on the first one of the Deluxe edition. It has 250,880 bytes.

## Original software

- [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0) (1997) at the Internet Archive
- [Greetings Workshop Deluxe 2.0](https://archive.org/details/microsoft-greetings-workshop-deluxe-v2-2disc-1997) (1997), two CDs
- [Greetings Workshop](https://archive.org/details/greetings-workshop-oem) (1997), an edition that came with new computers
- [Greetings Workshop 1.0](https://archive.org/details/Microsoft_Greetings_Workshop_Microsoft_1996) (1996), and [another copy](https://archive.org/details/greetings-workshop)
- [A preview](https://archive.org/details/greet_202202) of July 1996
- [Graphics Studio Greetings](https://archive.org/details/microsoft-graphics-studio-greetings-1999) (1999), the program that followed

Some data files of the CD of version 2.0 were opened for this page. The program was not run, and the other discs were not opened.

## Related formats

None known.

## Technical specification

The layout isn't described anywhere that was found. In the one sample the container has the stream `CONTENTS` for the document itself and folders `Object 1` and so on for its pictures, with a stream `UPicOleObjData` in each.

The CD also has previews of its designs with the ending `.thm`. They start with the width and the height, four bytes each with the low byte first; both are 152 in the four files that were opened. The pixels that follow are packed.

## Open questions and notes

- The word `CHNKINK` at the start of `CONTENTS` may help to find a relative: the same word may stand in documents of other Microsoft programs. This wasn't looked at
- How the previews are packed

## Sources

- Versions: Microsoft on [version 1.0](https://news.microsoft.com/source/1996/09/11/microsoft-and-hallmark-connections-team-up-to-offer-microsoft-greetings-workshop/) and [version 2.0](https://news.microsoft.com/source/1997/10/16/microsoft-and-hallmark-connections-announce-new-version-of-greetings-workshop-featuring-new-technology-for-creating-multimedia-greetings-for-the-internet/)
- Date: [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0)
- [Microsoft Greetings Workshop 2.0](https://archive.org/details/microsoft-greetings-workshop-2.0), for the files
