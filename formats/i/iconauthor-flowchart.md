---
id: iconauthor-flowchart
name: "IconAuthor flowchart"
also_known_as: ["IconAuthor application", "IWM"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["iw", "iwm"]
mime_types: []
platforms: ["Windows", "OS/2"]
developers: ["AimTech"]
first_released: "<=1996"
date_basis: "sourced limit: IconAuthor 7.0 on a disc of April 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# IconAuthor flowchart

Programs made with IconAuthor by AimTech, a tool for courses, tests and information desks with pictures, sound and video. The author doesn't write text but puts icons into a flowchart. Each icon does one thing, such as showing a picture or playing a sound. The file holds this flowchart; the pictures and sounds are files next to it.

## How to recognise it

By TrID's list, made from 28 files:

| Offset | Bytes |
|---|---|
| 0 | 81 in hexadecimal |
| 8 | `81 00` |
| 11 | a full stop |
| 14 | `20 00` |

The text `0'START` comes later. Every flowchart begins with a Start icon, which the program puts there itself.

## Versions and variants

The endings `.iw` and `.iwm` are both used. In the maker's manuals the application that the author opens and runs is always an `.iwm` file.

Pages with buttons, text and pictures are files of their own, "SmartObjects", with the ending `.smt`.

## What opens it

| Program | What it does |
|---|---|
| IconAuthor (Windows, OS/2, closed) | the program itself |

## Documentation

No description of the bytes was found. The manuals on AimTech's disc show how the program is used.

- [Aimtech Test Drive CD-ROM](https://archive.org/details/aimtech_testdrivecdrom), folder `DOCS/IAUTHOR`: manuals and leaflets for IconAuthor 7.0 as PDF
- [Personal Computer World Interactive 2](https://archive.org/details/pcwoct96), folder `DOCS/IAUTHOR`: `IA_BEGIN.PDF`, the Test Drive Manual of IconAuthor 7.0
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/iw-ia.trid.xml), from 28 files
- [Thesis with a chapter on authoring systems](https://homepages.cwi.nl/~lynda/thesis/Chap4.pdf) (PDF), section 4.3.3.2 on IconAuthor

## Samples

- [Aimtech Test Drive CD-ROM](https://archive.org/details/aimtech_testdrivecdrom) at the Internet Archive: many `.iw` and `.iwm` files, from 157 bytes (`CLEARPAL.IW`) to over 100 KB (`CARTOON.IW`)
- [Personal Computer World Interactive 2](https://archive.org/details/pcwoct96) at the Internet Archive: the same example, a bicycle shop

## Original software

- [Aimtech Test Drive CD-ROM](https://archive.org/details/aimtech_testdrivecdrom) (April 1996) at the Internet Archive, with a trial of IconAuthor 7.0

It was not opened for this page, apart from its list of files and its manuals.

## Related formats

- [Asymetrix Compel presentation](../a/asymetrix-compel.md): another Windows program for shows with pictures and sound

## Technical specification

The layout isn't known beyond the bytes above.

## Open questions and notes

- The smallest sample has only 157 bytes. Together with the larger ones and the manual, which shows the same flowcharts as pictures, that is a good start for finding out the layout.

## Sources

- Date: [Aimtech Test Drive CD-ROM](https://archive.org/details/aimtech_testdrivecdrom), dated April 1996
- [Personal Computer World Interactive 2](https://archive.org/details/pcwoct96)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/iw-ia.trid.xml)
- [Thesis with a chapter on authoring systems](https://homepages.cwi.nl/~lynda/thesis/Chap4.pdf)
