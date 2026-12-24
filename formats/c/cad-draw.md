---
id: cad-draw
name: "CAD/DRAW"
also_known_as: ["CAD/DRAW", "TVG", "T4G", "T3G", "T2G"]
kinds: ["vector"]
extensions: ["t4g", "t3g", "t2g", "mpg"]
mime_types: []
platforms: ["Windows"]
developers: ["TommySoftware"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1991"
registry_ids:
  just_solve: "CAD/DRAW"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["CADDrawDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification"]
---

# CAD/DRAW

CAD/DRAW is a software program released by TommySoftware for Windows. It has several different file formats based on the version of the program.

## How to recognise it

The files start with the text `TommySoftware MP` (version 1) or `TommySoftware TV` (versions 2 and 4). A packed drawing of version 4 starts with `PK` and has `TSCD4TMP.T4G` at offset 30.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | <=1991 | `.mpg`, binary; version 1.05 of the program is from 1992 | [archive.org](https://archive.org/details/TSCAD0_ZIP), [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 2 | not found | `.t2g`, binary; the text says 2.01 | [TrID definitions](https://mark0.net/soft-trid-e.html) |
| 3 | not found | `.t3g` | [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js) |
| 4 | <=1995 | `.t4g`, a text file; can be packed as a ZIP file | [TrID definitions](https://mark0.net/soft-trid-e.html) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| MPG_T2G (run by dexvert, win7) | original program |
| T2G_T3G (run by dexvert, win7) | original program |
| T3G_T4G (run by dexvert, win7) | original program |
| CADDraw (run by dexvert, win7) | original program |

### From the ArchiveTeam wiki

- [CAD/DRAW 4.25](https://archive.org/details/t425l1e_zip)

## Documentation

- [`tosoapi4.h`](https://discmaster.textfiles.com/view/10269/CICA%2032%20For%20Windows%20CD-ROM%20%28Walnut%20Creek%29%20%28March%202000%29%20%28Disc%204%29.iso/disc4/cad/t425l1d.zip/T425L1D.EXE/_001410_/tosoapi4.h), the maker's C header for writing add-ons to version 4. It lists the kinds of object; whether it explains the file was not checked

## Samples

- [dexvert samples: CADDrawDrawing](https://sembiance.com/fileFormatSamples/image/CADDrawDrawing/)
- At least 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=CADDrawDrawing), dated 1991 to 1997; its search stops at 200
- [A drawing of version 4](https://discmaster.textfiles.com/view/2204/BUGCD1997_12.ISO/mulmedia/caddraw/_001000_/PROFI_02.T4G) that can be read as text

## Original software

- TommySoftware CAD/DRAW 4 (4.25, 2000); Windows 32-bit; not stated
- TommySoftware CAD/DRAW 4 (t425l1e.zip) is the copy dexvert runs; TommySoftware CAD/DRAW 4 L2 v4.25 (English) on archive.org
- Can export WMF, by dexvert's script for the original program

## Related formats

None found yet.

## Technical specification

Versions 2 to 4 start with the text `TommySoftware TVG`. **Version 4 is a text file**, seen in 12 samples. After the first line, `TommySoftware TVG 4.00;`, it is made of sections. Each starts with its name between equals signs, such as `=PEN=;`, and ends with `=END=;`; the last one is `=EXIT=;`. Inside, values are separated by commas and records end with a semicolon. An empty value stands for a default.

| Section | Contents |
|---|---|
| `DRAWING` | the name |
| `PAGE` | page number and size in millimetres |
| `DEFAULT`, `SYSTEM`, `WINDOW` | settings |
| `COLOR` | colours |
| `PEN` | for each pen, a name, colours, a width in millimetres and the number of a line style |
| `LINE` | line styles: a name, and the lengths of dashes and gaps |
| `HATCH` | hatch patterns |
| `LAYER` | layers, with a name and number |
| `OBJECT` | the drawing |

Each object starts with its kind, such as `|OBJ Line|`. The kinds in the samples are `Line`, `Circle`, `CircArc`, `Ellipse`, `Curve`, `Spline`, `Surface` (a filled area), `Hatch`, `StdText`, `Mark`, `DimDist`, `DimRad`, `DimDia` and `DimAngle` (dimensions), and `GeoLine` and `GeoCircle` (construction lines). After the kind come the object's own colour and line, or a layer's, and a list of numbered points. Text is written with the name of a Windows font.

Version 1, and version 2 after its first line, are binary.

## Open questions and notes

- The original tools `MPG_T2G`, `T2G_T3G` and `T3G_T4G` convert each version to the next.
- Blocks were not in the samples, so how symbols are stored is open.
- `.mpg` here has nothing to do with MPEG video.

## Sources

- Date: <https://archive.org/details/TSCAD0_ZIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CAD/DRAW), CC0
- [dexvert: `src/format/image/CADDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/CADDrawDrawing.js)
- <https://archive.org/details/t425l1e_zip>
- <https://archive.org/details/t425l2e_zip>
- [dexvert: `src/program/image`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `TommySoftware CAD/Draw drawing`
- Date limit and samples: [DiscMaster](https://discmaster.textfiles.com/search?format=CADDrawDrawing)
