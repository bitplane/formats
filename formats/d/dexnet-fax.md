---
id: dexnet-fax
name: "dexNET fax (Fujitsu)"
also_known_as: ["dexNET 200", "dexNET PC210"]
kinds: ["fax or scanned page"]
extensions: ["001", "dxn"]
mime_types: []
platforms: ["DOS"]
developers: ["Fujitsu"]
first_released: "<=1990"
date_basis: "sourced limit: a WordPerfect driver of November 1990 for it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# dexNET fax (Fujitsu)

Fax pages of Fujitsu's dexNET, a fax modem with a DOS program. The dexNET 200 is a box for the serial port, and its program is called dexNET PC210.

## How to recognise it

No fixed beginning was found. The program gave its files the ending `.001`. `.DXN` is the ending that WordStar 7 asked its users to put in its place, because many fax programs used the same few endings.

## Versions and variants

None recorded yet.

## What opens it

No program for current systems was found that opens it.

| Program | What it does |
|---|---|
| WordStar 7 for DOS (WordStar International, 1992; [archive](https://archive.org/details/sawyer-wordstar-7-archive-20240812)) | puts such pages into a document, says its manual |
| AutoVue (Oracle), releases before 19.3.1 | viewer; its release notes say that 19.3.1 dropped the format |

## Documentation

- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), WordStar International, 1992: a table on pages 9-19 and 9-20 names the maker of each fax format, the ending of its files and the ending that WordStar wants
- [WordPerfect Magazine, 1991](https://archive.org/details/wpmag): a short piece on the dexNET 200 Fax Modem and its program
- [Dvorak's guide to PC connectivity](https://archive.org/details/dvoraksguidetopc0000dvor), 1992: has a table of fax formats and their endings. The book can only be borrowed, and only the lines that archive.org's search shows were read

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 943](https://github.com/Hawkynt/PNGCrushCS/issues/943)
- The ArchiveTeam wiki only names the format in its list of graphics formats.

## Sources

- Date: [WordPerfect Magazine, 1991](https://archive.org/details/wpmag), on the dexNET 200 Fax Modem
- Name: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphics) (list entry only)
- [WordStar 7 for DOS manual](https://archive.org/details/wordstar-7-manual), pages 9-19 and 9-20
- [AutoVue 19.3.2 release notes](https://archive.org/details/manualzilla-id-5667932), April 2009: list of dropped formats; it writes "Fujitso"
