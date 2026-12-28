---
id: xlib-mode-x-bitmap
name: "XLIB Mode X bitmap (LBM, PBM, CBM)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["lbm", "pbm", "cbm"]
mime_types: []
platforms: ["DOS"]
developers: ["Themie Gouthas", "Matthew MacKenzie"]
first_released: "<=1993"
date_basis: "sourced limit: [version 3 of XLIB](https://archive.org/details/XLIB03_ZIP), of 1993, has the modules for linear, planar and compiled bitmaps"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# XLIB Mode X bitmap (LBM, PBM, CBM)

Small pictures for games made with XLIB, a free graphics library for the VGA mode called Mode X.

## How to recognise it

No signature. The endings also belong to other formats: `.lbm` to [ILBM](../i/ilbm.md) and `.pbm` to [PBM](../p/pbm-pgm-ppm.md).

XLIB describes these bitmaps in memory. That they were saved as files with these endings comes from lists of file endings.

## Versions and variants

| Kind | What it is |
|---|---|
| linear bitmap (LBM) | the pixels row by row |
| planar bitmap (PBM) | the pixels sorted into the four planes of Mode X |
| compiled bitmap (CBM) | machine code that draws the picture, made for one width of screen |
| video bitmap (VBM) | a table with masks; the pixels themselves are in the memory of the graphics card |

## What opens it

| Program | What it does |
|---|---|
| [XLIB](https://github.com/sceners/grumpys-source-pack-collection/tree/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06) (C and assembler, source open) | the library itself; it draws the bitmaps and converts between LBM and PBM |

## Documentation

- [xlibref1.doc](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XLIBREF1.DOC): the manual of XLIB 6, with the layout of each kind
- [xbmtools.asm](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XBMTOOLS.ASM): converts between linear and planar bitmaps

## Samples

None recorded yet.

## Original software

- [XLIB 6](https://github.com/sceners/grumpys-source-pack-collection/tree/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06), with source code and demos
- [XLIB 3](https://archive.org/details/XLIB03_ZIP), 1993

## Related formats

- [XLIB Mode X font](../x/xlib-mode-x-font.md): the fonts of the same library

## Technical specification

| Byte | Linear bitmap | Planar bitmap |
|---|---|---|
| 0 | width in pixels, 1 to 255 | width in groups of 4 pixels, 1 to 255 |
| 1 | height, 1 to 255 | height, 1 to 255 |
| from 2 | one byte for each pixel | plane 0, then planes 1, 2 and 3, each of width x height bytes |

The colours are not in the bitmap. In masked drawing, pixels of colour 0 are left out.

## Open questions and notes

None recorded yet.

## Sources

- [xlibref1.doc](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XLIBREF1.DOC)
- [xbmtools.asm](https://github.com/sceners/grumpys-source-pack-collection/blob/12054e64588e6ac44d6bb9ba1ff39667f5e661ac/XLIB06/XBMTOOLS.ASM)
