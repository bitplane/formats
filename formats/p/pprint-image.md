---
id: pprint-image
name: "PPrint picture, stencil and pattern"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["ima", "frm", "pat", "pag", "col"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1992"
date_basis: "sourced limit: the dates of the example files of the program, January and February 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation", "developer"]
---

# PPrint picture, stencil and pattern

Files of PPrint, a program for page layout on the Amiga.

## How to recognise it

| Extension | Start of the file | Files behind the definition |
|---|---|---|
| `.ima`, picture | `IMAGE`, 0x00 | 22 |
| `.frm`, stencil | `DFORM`, 0x00 | 7 |
| `.pat`, pattern | `DTP.PATT`, 0x00 | 3 |
| `.pag`, page | `DTPAGE`, 0x00 | 4 |
| `.col`, colour map | `COLMAP`, 0x00 | 2 |

## Versions and variants

- `Anleitung.asc`, the manual on the discs below, would tell the versions. It was not opened

## What opens it

| Program | What it does |
|---|---|
| PPrint DeLuxe (Amiga) | the program itself |

## Documentation

- [TrID: `ima-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/ima-pprint.trid.xml): the first bytes
- [TrID: `frm-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frm-pprint.trid.xml): the first bytes
- [TrID: `pat-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-pprint.trid.xml): the first bytes
- [TrID list, P](https://mark0.net/soft-trid-deflist-p.html) and [C](https://mark0.net/soft-trid-deflist-c.html): `.pag` and `.col`

## Samples

- The same discs have examples in the folder of the program: the pages `Sternzei.pag` (15,358 bytes) and `Urkunde.pag` (36,159 bytes), the forms `DiskEtti_3.5.frm` and `PaketEtikett.frm` (108 bytes each), and `Pattern1.pat` and `Pattern2.pat` (1,600 bytes each). They were not opened for this page.

## Original software

- [R-H-S DTP Kollektion](https://archive.org/details/r-h-s-color-kollektion_202201), two CD-ROMs in German with PPrint DeLuxe. The disc "DTP-Kollektion" has the program in the folder `PPrintDL`, with the dates of 1992 to 1994, and the German manual `Anleitung.asc`. The disc "Color-Kollektion" has it in `Amiga/PPrintDL`. It was not opened for this page.

The print program PPrint 1.10 by Marc Jackisch (1991, [Aminet](https://amithlon.aminet.net/text/print/PPrint.readme)) is another one.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- This page rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: [R-H-S DTP Kollektion](https://archive.org/details/r-h-s-color-kollektion_202201), file list
- [TrID: `ima-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/ima-pprint.trid.xml)
- [TrID: `frm-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frm-pprint.trid.xml)
- [TrID: `pat-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-pprint.trid.xml)
- [R-H-S DTP Kollektion](https://archive.org/details/r-h-s-color-kollektion_202201)
- [PPrint 1.10](https://amithlon.aminet.net/text/print/PPrint.readme)
