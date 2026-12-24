---
id: st-cad-drawing
name: "ST-CAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dvg", "ptp", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Matthias Krutz"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stCADDrawing"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# ST-CAD drawing

A drawing from ST-CAD, a program for technical drawings and circuit diagrams on the Atari ST.

## How to recognise it

Files start with `STCAD0` and three more digits. Symbol libraries start with `ST-CAD-SYM0`.

## Versions and variants

| Extension | What it holds | Signature |
|---|---|---|
| `.dvg` | a drawing | `STCAD0095`, `STCAD0098`, `STCAD0110` in samples |
| `.ptp` | a drawing used as a template for new ones | as above |
| `.sym` | a library of up to 255 symbols | `ST-CAD-SYM0` |

A different program for the Atari ST was also called [ST Cad](https://discmaster.textfiles.com/view/21225/Floppyshop%20-%20DTP/Floppyshop%20-%20DTP.iso/cad/st_cad/st_cad.doc), by Yaron Kidron. Its format has no page.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ST-CAD (Atari, shareware) | the original program. It also imports and exports DXF, but only the drawn objects, and the trial version cannot export ([guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT)) |

## Documentation

- [ST-CAD's guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT) for version 1.03, in German: all commands and what each object can hold, not the bytes of the file
- [AtariUpToDate: ST-CAD](https://www.atariuptodate.de/en/591/st-cad): about the program; it names an article in ST-Computer 05/1999

## Samples

- 29 files on [DiscMaster](https://discmaster.textfiles.com/search?format=stCADDrawing), dated 1996 to 2000

## Original software

- ST-CAD 1.03; Atari ST; shareware; on the ST-Computer CD of October 1998, on [DiscMaster](https://discmaster.textfiles.com/browse/26802/STC_CD_10_1998.iso/ANWEND/STCAD103)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): the way in and out

## Technical specification

The layout is not known. The [guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT) shows what the file has to hold:

- Objects: point, line, polygon, circle, arc, ellipse, part of an ellipse, freehand line, text, dimension, hatching, filled rectangle and filled area. 2D only
- Every object has a layer from 0 to 255, a pen from 1 to 7, a style, and a group or none
- Coordinates in millimetres and angles in degrees, whatever unit is shown
- Pens are widths from 0.18 to 1.4 mm, not colours. The program has no colours
- Six line styles, and fills in 256 levels of grey
- Names of layers and symbols have up to 31 characters
- Dimensions follow the objects they measure
- Text uses the system's fonts, by number. A missing font is replaced
- The number of objects and characters is limited by settings, 200 and 500 at first

The files also hold the name of a person, in the samples the author of the program.

## Open questions and notes

- The numbers of the format do not match those of the program: 0110 and 1.03 are close, but no list was found

## Sources

- Date limit: samples from March 1996 on [DiscMaster](https://discmaster.textfiles.com/search?format=stCADDrawing)
- [ST-CAD's guide](https://discmaster.textfiles.com/view/26802/STC_CD_10_1998.iso/ANWEND/STCAD103/GUIDES/ST_CAD.TXT)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ST-CAD Drawing)
- <https://www.atariuptodate.de/en/591/st-cad>
