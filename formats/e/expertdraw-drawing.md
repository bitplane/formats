---
id: expertdraw-drawing
name: "ExpertDraw drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1991"
date_basis: "sourced limit: a magazine test of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["expertDrawDrawing"]
opened_by: "original software"
status: researched
needs: ["developer", "extension", "versions", "specification", "samples", "reverse engineering"]
---

# ExpertDraw drawing

The drawing file of ExpertDraw, a vector drawing program for the Amiga. The program also takes in drawings of Aegis Draw, clips of Professional Draw and files of VectorTrace, and writes PostScript, Professional Draw clips and IFF pictures.

## How to recognise it

Files begin with `EXPD` and the byte `01` (TrID, from 3 files). TrID gives no ending. A font of the program, with the ending `.expf`, begins with `EXPF` (TrID, from 4 files).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| ExpertDraw (Amiga, closed) | the program itself |

No other reader was found.

## Documentation

No description of the format was found.

- [Amiga Kickstart, November 1991](https://archive.org/details/amiga-kickstart-91-11): a test of the program, in German. It was sold in Germany by Gold Vision, Berlin
- [CU Amiga, November 1993](https://archive.org/details/CUAmiga022Dec91): how to use the version on the cover disk. The issue is one of several files in this item

## Samples

None recorded yet.

## Original software

- [Commodore Amiga TOSEC collection of April 2012](https://archive.org/details/Commodore_Amiga_TOSEC_2012_04_10) at the Internet Archive has the cover disk of CU Amiga, November 1993 (number 68) with ExpertDraw

It was not opened for this page.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Who made the program isn't clear. The German seller is known, and an English one, The Digital Warehouse, sold the manual in 1993.
- The program's fonts have a tool of their own, ExpertDraw Font System. It turns fonts of PageStream and other programs into its own kind.
- [Expert Draw](https://winworldpc.com/product/expert-draw/1x) by Expert Software (1993) has nearly the same name but is a drawing program for the Macintosh. TrID's entry for the font says that ExpertDraw is a tool for the Amiga.

## Sources

- Date: [Amiga Kickstart, November 1991](https://archive.org/details/amiga-kickstart-91-11)
- [CU Amiga, November 1993](https://archive.org/details/CUAmiga022Dec91)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ExpertDraw drawing)
- [TrID: ExpertDraw Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/expf-ed.trid.xml)
