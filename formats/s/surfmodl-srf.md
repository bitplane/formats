---
id: surfmodl-srf
name: "SURFMODL data file (SRF)"
also_known_as: ["SURFMODL model"]
kinds: ["3D model or scene"]
extensions: ["srf", "ini"]
mime_types: []
platforms: ["MS-DOS", "SunOS (NeWS)"]
developers: ["Kenneth Van Camp"]
first_released: "1987"
date_basis: "the history in the program's source gives version 1.0 as February 1987, [surfsrc3.zip](https://server.ccl.net/cca/software/MS-DOS/surfer/surfmodl/surfsrc3.zip)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# SURFMODL data file (SRF)

SURFMODL is a public domain program for the IBM PC that draws surface models: as wire frames, with hidden lines removed, or shaded, with several lights and shadows. Its model file is plain text with a list of materials, a list of points and a list of flat surfaces. Kenneth Van Camp wrote the program, and others added to it. Some helper programs make the files from outlines, functions or finite element data.

Do not take it for the other files ending in `.srf`, such as [FreeSurfer](../f/freesurfer-surface.md) and [BrainVoyager](../b/brainvoyager-srf.md) surfaces or [Sony raw photographs](../s/sony-srf.md).

## How to recognise it

- There is no mark. The first line is a free title. The second line that is not a comment holds one number from 1 to 5, the version. The next one holds four numbers in version 1, six in version 2 and five from version 3 on.
- Up to version 2 of the program the files had no ending at all. Version 3 asks for `.SRF`, because its file selector looks for that ending.
- A file with the same name and the ending `.INI` often stands next to it. It holds the view, the lights and the colours.

## Versions and variants

| Version | What changes |
|---|---|
| 1 | order of the counts: points, surfaces, corners, materials; two constants for each material |
| 2 | the materials come first in the counts; a number of "script" entries and the number of sides are added |
| 3 | a third constant for each material; the script count is gone |
| 4 | ambient light for each material |
| 5 | a second line for each material with red, green and blue, for VGA palettes. The guide only describes version 4 |

The `.INI` file has two forms. In the older one it held bare numbers; since version 3.00 of the program every line begins with a word such as `EYE:`. A program INICVT turns the old form into the new one.

## What opens it

| Program | What it does |
|---|---|
| SURFMODL | the original, with its source in Turbo Pascal |
| SURFMODL for NeWS | a port to C for Sun workstations, with source; reads versions 1 to 4 |
| PREPROC | comes with SURFMODL; makes and joins data files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The archive [surfdoc3.zip](https://server.ccl.net/cca/software/MS-DOS/surfer/surfmodl/surfdoc3.zip) holds the user's guide SURFMODL.DOC (chapter "SURFMODL data file format") and 300NOTES.TXT, the notes for version 3.
- The archive [surfsrc3.zip](https://server.ccl.net/cca/software/MS-DOS/surfer/surfmodl/surfsrc3.zip) holds the source. READFILE.INC reads the model, INREAL.INC splits the lines, READCFG.INC reads the `.INI` file.
- The C port is a second look at the same reader: [readfile.c](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/readfile.c), [inreal.c](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/inreal.c) and its [readme](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/readme).

## Samples

- The [folder of the C port](https://github.com/IanDarwin/OpenLookCDROM/tree/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl) holds models such as `cube`, `tetra` and `spring`, most of them with an `.ini` file.
- The Simtel collection has the original sample data as [SURFDAT3.ZIP](https://www.synchro.net/files/Simtel.Feb-1995/SURFMODL/).

## Original software

- [Simtel copy of version 3](https://www.synchro.net/files/Simtel.Feb-1995/SURFMODL/), eleven archives. The program is in the public domain.

## Related formats

- [BrainVoyager surface (SRF)](../b/brainvoyager-srf.md), [FreeSurfer surface, curvature and paint files](../f/freesurfer-surface.md) and [Sony SRF](../s/sony-srf.md): other formats with the ending `.srf`
- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): another text format with a list of points and a list of faces

## Technical specification

The file is ASCII text. The first line is the title. In all other lines numbers stand apart by spaces, tabs or commas; two commas in a row stand for a zero. A line that begins with `*` is a comment and is skipped, and an asterisk later in a line starts a comment too. The parts follow each other in this order:

1. The title.
2. The version number.
3. The counts.
4. The materials, one line each (two in version 5).
5. The points, one line each: x, y, z.
6. The surfaces.

**Counts**

| Version | Numbers in the line |
|---|---|
| 1 | points, surfaces, most corners of one surface, materials |
| 2 | materials, points, surfaces, script entries, most corners, sides |
| 3, 4, 5 | materials, points, surfaces, most corners, sides |

"Sides" is 1 or 2. With 1 a surface is only drawn when it is seen from the side on which its corners run counter-clockwise. With 2 it is drawn from both sides, which is meant for functions and other shapes without thickness.

**Material**

| Version | Numbers in the line |
|---|---|
| 1, 2 | first and second constant of reflection, colour number |
| 3 | three constants, colour number |
| 4 | three constants, colour number, ambient light from 0 to 1 |
| 5 | the same as 4; then a line of six numbers, of which the first three are the greatest red, green and blue, from 1 to 256. The reader wants six numbers but leaves the other three unused |

For versions 1 to 3 the reader takes 0.1 as the ambient light. The guide allows colour numbers from 1 to 3 for wire frames.

**Surface:** number of corners, number of the material, then the numbers of the points at the corners. Points and materials are counted from 1. A long surface may go on over further lines.

The guide gives as limits 20 materials, 1024 points, and 3000 for the number of surfaces times the most corners.

**The .INI file** also takes lines with `*` as comments. Every other line is a word in capitals, a colon and values: `EYE:` and `FOCAL:` with x, y and z for the eye and the point it looks at, `MAGNIFY:`, `VIEWTYPE:` (STD, XY, YZ or XZ), `LIGHT:` followed by `LTCOORD:` and `LTINTENS:` for each light, `MATL:` followed by `MATCOLOR:`, `MATRGB:` and others for each material, `SHADOWING:` and `GOURAUD:`. The program reads its own SURFMODL.CFG first and then this file, so the `.INI` file wins.

## Open questions and notes

- The Pascal source and the C port agree on versions 1 to 4. Version 5 rests on the Pascal source alone.
- What the "script" entries of version 2 were is not known; both readers read their number and do nothing with it.
- What the last three numbers of the colour line in version 5 mean is not known.
- PREPROC has its own input files, for shapes of revolution and extrusion. The guide describes them; they are not covered here.

## Sources

- [surfdoc3.zip](https://server.ccl.net/cca/software/MS-DOS/surfer/surfmodl/surfdoc3.zip)
- [surfsrc3.zip](https://server.ccl.net/cca/software/MS-DOS/surfer/surfmodl/surfsrc3.zip)
- [readfile.c](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/readfile.c)
- [inreal.c](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/inreal.c)
- [readme](https://github.com/IanDarwin/OpenLookCDROM/blob/2aa032ddc0a737bb420463c0a508a0f4867c1667/NeWS/news-tape/applications/surfmodl/readme)
