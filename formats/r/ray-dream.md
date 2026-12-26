---
id: ray-dream
name: "Ray Dream Designer and Ray Dream Studio scene"
also_known_as: ["Ray Dream Designer scene", "Ray Dream Studio scene", "Corel Dream 3D scene"]
kinds: ["3D model or scene"]
extensions: ["rd3", "rd4", "rds", "d3d", "car"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Ray Dream", "Fractal Design", "MetaCreations"]
first_released: "<=1994"
date_basis: "sourced limit: version 3 of the program, whose files end in rd3, came out in January 1994, [Wikipedia](https://en.wikipedia.org/wiki/Ray_Dream_Studio)"
registry_ids:
  just_solve: "Ray_Dream"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rayDreamDesignerScene"]
opened_by: "closed program only"
status: researched
needs: ["original software", "specification"]
---

# Ray Dream Designer and Ray Dream Studio scene

Ray Dream Designer was a modelling and rendering program for the Macintosh, later also for Windows. Later it was called Ray Dream Studio. Corel sold a version of it as Corel Dream 3D. Its scene files hold a whole scene of the program. No public description of the layout was found, so this page only tells how to know the files.

## How to recognise it

The file begins with the four characters `3DC ` (bytes 33 44 43 20). After them comes text with the name and version of the program that wrote the file, for example "Ray Dream Designer(R) 3.0" or "Ray Dream Studio(TM) 5" ([Just Solve](http://fileformats.archiveteam.org/wiki/Ray_Dream)).

On a Macintosh, files of these programs have the type `RD3F`, `RD4F` or `RDSF` and the creator `Dr3d`, `RD3A`, `RD4A` or `RD5A` ([dexvert's entry](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/poly/rayDreamDesignerScene.js)).

## Versions and variants

| Ending | Written by |
|---|---|
| rd3 | Ray Dream Designer 3 |
| rd4 | Ray Dream Designer 4 |
| rds | Ray Dream Studio 5 |
| d3d | Corel Dream 3D, sold with CorelDRAW from version 6 |
| car | Carrara, the program that followed Ray Dream Studio |

Just Solve says that the Corel and the Carrara files are the same format under another ending. We found no second source for that. Lists of file endings also give rd5, r3d and dr3d for these programs; what these files look like is not known.

## What opens it

| Program | What it does |
|---|---|
| Ray Dream Studio 5.5 | the converter dexvert drives this program to open rd3, rd4 and rds files |
| Carrara | the program that followed; whether it opens all older files was not checked |

No program with public source that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve: Ray Dream](http://fileformats.archiveteam.org/wiki/Ray_Dream): how the files begin and which endings belong together
- [dexvert's entry for the format](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/poly/rayDreamDesignerScene.js): endings, Macintosh types and the program it uses

## Samples

- [dexvert's samples](http://sembiance.com/fileFormatSamples/poly/rayDreamDesignerScene) (listed by Just Solve; not opened)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not known beyond the first bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | the characters `3DC ` |
| 4 | ? | text: name and version of the program |
|  | ? | not known |

## Open questions and notes

- That rd3 belongs to version 3 is our reading of the ending and of the Macintosh type `RD3F`. Just Solve only says it of rd4 and version 4.
- We searched the web and GitHub for a description or a reader of the inside of these files and found none.
- Wikipedia gives 1991 for the first release of the program, 1993 for version 2, January 1994 for version 3 and 1995 for version 4. Just Solve gives 1989 for the program; Wikipedia says it was developed from 1989 to 1991. Whether versions 1 and 2 wrote the same format is not known.
- Wikipedia lets Corel's version start in 1995, Just Solve in about 1996.

## Sources

- [Wikipedia: Ray Dream Studio](https://en.wikipedia.org/wiki/Ray_Dream_Studio)
- [Just Solve: Ray Dream](http://fileformats.archiveteam.org/wiki/Ray_Dream)
- [dexvert's entry for the format](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/poly/rayDreamDesignerScene.js)
