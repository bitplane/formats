---
id: real-draw-project
name: "Real-DRAW project"
also_known_as: ["Real-DRAW PRO project", "E-JPG"]
kinds: ["vector", "raster"]
extensions: ["rdw", "jpg"]
mime_types: []
platforms: ["Windows"]
developers: ["MediaChance"]
first_released: "<=2002"
date_basis: "sourced limit: `realdraw15.exe` on [K-CD 16/2002](https://archive.org/details/k-cd-16-2002) is dated 25 April 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Real-DRAW project

Projects of Real-DRAW, a drawing program for Windows by MediaChance. Everything in a project stays an object that can be changed: shapes, texts, pictures and brush strokes, with their textures, lights, shadows and 3D effects.

## How to recognise it

By TrID's list, made from 20 files, a project starts with the byte 08 and then `OSCARDA`. The byte 08 may be the length of a name of eight letters, but only seven of them are the same in all files.

## Versions and variants

| Kind | What it is |
|---|---|
| `.rdw` | the ordinary project file |
| E-JPG | a JPEG picture with the project inside. Any program shows the picture, and Real-DRAW opens the objects in it. The picture can be small or poor without harm to the project |

## What opens it

| Program | What it does |
|---|---|
| Real-DRAW V (Windows 10 and 11, closed) | the program itself; it exports JPEG, PNG, BMP, SVG and PSD with layers |
| Real-DRAW, 32-bit version (Windows XP to 11, closed) | the older program, also still offered |

## Documentation

No description of the bytes was found.

- [Export](http://www.mediachance.com/realdraw/help/export.htm) in the program's manual: `.rdw` and E-JPG
- [Object Library](http://www.mediachance.com/realdraw/help/objlib.htm) in the same manual
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rdw.trid.xml), from 20 files
- [Real-DRAW](https://www.mediachance.com/realdraw/) and [its features](https://www.mediachance.com/realdraw/features.html) at the maker's site

## Samples

None recorded yet.

## Original software

- [Real-DRAW](https://www.mediachance.com/realdraw/) at the maker's site, with trial versions of both
- Real-DRAW 1.5, `RealDraw/realdraw15.exe` (8,505,025 bytes, April 2002) on the Finnish magazine disc [K-CD 16/2002](https://archive.org/details/k-cd-16-2002)

## Related formats

- [JPEG](../j/jpeg.md): the picture around an E-JPG
- [PSD](../p/psd.md): one of the exports, with a layer for every object

## Technical specification

The layout isn't known. Where the project stands in an E-JPG isn't known either.

## Open questions and notes

- An E-JPG and a plain JPEG made from the same project would show where the project is kept.

## Sources

- Date: [K-CD 16/2002](https://archive.org/details/k-cd-16-2002): list of files
- [Export](http://www.mediachance.com/realdraw/help/export.htm)
- [Object Library](http://www.mediachance.com/realdraw/help/objlib.htm)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/r/rdw.trid.xml)
- [Real-DRAW](https://www.mediachance.com/realdraw/)
- [its features](https://www.mediachance.com/realdraw/features.html)
