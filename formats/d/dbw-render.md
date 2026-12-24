---
id: dbw-render
name: "DBW Render"
also_known_as: []
kinds: ["raster"]
extensions: ["tmp"]
mime_types: []
platforms: ["Amiga", "DOS", "Windows"]
developers: ["David B. Wecker"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DBW Render

The output file of DBW_Render, a ray tracer that David B. Wecker wrote on a DEC VAX and moved to the Amiga in 1987. The program computes a picture line by line over many hours and writes each finished line to a `.tmp` file, which a separate program then displays.

## How to recognise it

Extension `.tmp`. There is no signature. In the version published by David Kinder the file starts with the width and height as 4-byte numbers, followed by numbered lines.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Amiga 1.0 | 1987 | original; 4 bits per colour part | [Aminet](http://aminet.net/gfx/3d/dbwrender.readme), David Kinder's README |
| MS-DOS port by John H. Lowery | about 1989 | the way a line is written changed (code comment dated 21 January 1989) | `fil.c` |
| Win32 build by David Kinder | not found | 7 bits per colour part, larger pictures, viewer can save PNG | README |

## What opens it

| Program | What it does |
|---|---|
| Display, from David Kinder's Win32 build (C++ source) | original program: shows the file and saves it as PNG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`ray.txt`](https://github.com/DavidKinder/DBWRender/blob/748886b74441d6734ec4ae21f1c81a06968ca369/ray.txt), the program's manual, gives the layout of a line
- [DBWRender source](https://github.com/DavidKinder/DBWRender): `src/fil.c` writes the file and `src/display.cpp` reads it

## Samples

None recorded yet.

## Original software

- [DBW_Render 1.0 for Amiga](http://aminet.net/package/gfx/3d/dbwrender) on Aminet; writes the format
- [Win32 build with source](https://github.com/DavidKinder/DBWRender); writes the format
- [OS/2 version](https://github.com/OS2World/APP-GRAPHICS-DBWRENDR)

## Related formats

None recorded yet.

## Technical specification

The Win32 build, uncompressed, with numbers in the machine's own order (little-endian on a PC):

| Part | Size |
|---|---|
| width | 4 bytes |
| height | 4 bytes |
| then for each line: line number | 4 bytes |
| red values | one byte per pixel, 7 bits used |
| green values | one byte per pixel |
| blue values | one byte per pixel |

A file can hold only some of the lines, and the viewer can put several files together, so parts of a picture could be computed again at higher quality. The Amiga original used 4 bits per colour part; its exact layout was not found and may differ from the above.

## Open questions and notes

PNGCrushCS also has a DbwRender entry, but it gives no source for its layout, so it is not credited.

## Sources

- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 107
- Date: [Aminet: dbwrender.readme](http://aminet.net/gfx/3d/dbwrender.readme) and the copyright line in `ray.txt`
- [DavidKinder/DBWRender](https://github.com/DavidKinder/DBWRender): `README.md`, `ray.txt`, `src/fil.c`, `src/ray.c`, `src/display.cpp`
