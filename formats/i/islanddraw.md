---
id: islanddraw
name: "IslandDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["draw", "vec"]
mime_types: []
platforms: ["Unix"]
developers: ["Island Graphics"]
first_released: "<=1989"
date_basis: "sourced limit: a prize that the program won in 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "reverse engineering", "date"]
---

# IslandDraw

The drawing format of IslandDraw, a Unix program by Island Graphics of San Rafael, California. It draws lines, curves, shapes and text, and was sold together with IslandWrite and IslandPaint for Sun and other workstations.

## How to recognise it

Extension `.draw`, or `.vec` in version 3.0: all drawings on its CD have that ending.

Two drawings from the CD of version 3.0 were looked at. Both begin with the four bytes `AA BB 00 11`. From byte 12 on both go on with readable text: a line feed, then `DrawFile1(ColorSet(`. Whether other versions begin the same way isn't known.

## Versions and variants

Versions of the program: 2.3 in May 1991, 3.0 in February 1992 (its CD for Sun is of 5 March 1992), 4.0 in August 1993. Whether the files changed isn't known.

## What opens it

Only IslandDraw itself is known. No open reader for the full picture was found.

## Documentation

No description of the format was found. About the program:

- [Help text on the File menu, on the CD of version 3.0](https://archive.org/download/island-suite-3.0-sun/Island_Productivity_Series_3.0_Sun3_Sun4.iso/ISLAND%2FIOFFICE_%2FHELP%2FENGLISH%2FID_FILEM.HLP): what the program loads and saves. It can also open SunDraw files
- [UnixWorld, February 1992](https://archive.org/details/unix-world-volume-ix-number-2-february-1992), from page 81: test of version 3.0
- [BYTE, May 1991](https://archive.org/details/eu_BYTE-1991-05_OCR): test of version 2.3
- [Test report of the US Air Force, 1993](https://archive.org/details/DTIC_ADA313101): CGM pictures loaded into IslandDraw 3.0. ArborText's program `cgm2draw` turned CGM into IslandDraw's files

## Samples

The CD of version 3.0 holds 95 `.vec` drawings:

- 17 in the folder `ISLAND/IOFFICE_/DEMO/DRAW`, for example [olive.vec](https://archive.org/download/island-suite-3.0-sun/Island_Productivity_Series_3.0_Sun3_Sun4.iso/ISLAND%2FIOFFICE_%2FDEMO%2FDRAW%2FOLIVE.VEC)
- 78 in `ISLAND/IOFFICE_/MORE_DEM`, most of them clip art, for example [M_STAND.VEC](https://archive.org/download/island-suite-3.0-sun/Island_Productivity_Series_3.0_Sun3_Sun4.iso/ISLAND%2FIOFFICE_%2FMORE_DEM%2FCLIP_ART%2FFUSIONAR%2FDREAMMAK%2FM_STAND.VEC)

## Original software

- [Island Productivity Series 3.0 for Sun-3 and Sun-4](https://archive.org/details/island-suite-3.0-sun) (5 March 1992): the CD with IslandWrite, IslandDraw and IslandPaint. [The CD image itself](https://archive.org/download/island-suite-3.0-sun/Island_Productivity_Series_3.0_Sun3_Sun4.iso), 85 MB

These pages show what was sold:

- [Advertisement in UnixWorld, December 1990](https://archive.org/details/unix-world-volume-vii-number-12-december-1990): the Island Productivity Series, 995 dollars
- [Silicon Graphics' list of programs](https://archive.irixnet.org/siliconsurf/products/appsdirectory.dir/Applications/Graphic_Arts/ApplicationNumber6227.html): IslandWrite, Draw & Paint, with 1,100 ready-made pictures

## Related formats

- [Island Graphics TIFF](../t/tiff.md): by the same makers

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [UnixWorld, December 1990, advertisement](https://archive.org/details/unix-world-volume-vii-number-12-december-1990): the prize of 1989
- [UnixWorld, February 1992](https://archive.org/details/unix-world-volume-ix-number-2-february-1992)
- [BYTE, May 1991](https://archive.org/details/eu_BYTE-1991-05_OCR)
- [CD of version 3.0](https://archive.org/details/island-suite-3.0-sun): first bytes, extension, drawings
- [Test report AFCTN 94-028](https://archive.org/details/DTIC_ADA313101): `cgm2draw`, version 4.0
- [Silicon Graphics, list of programs](https://archive.irixnet.org/siliconsurf/products/appsdirectory.dir/Applications/Graphic_Arts/ApplicationNumber6227.html)
