---
id: xenodream
name: "XenoDream parameters"
also_known_as: ["XenoDream Graphics Data"]
kinds: ["3D model or scene"]
extensions: ["xep"]
mime_types: []
platforms: ["Windows"]
developers: ["XenoDream Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# XenoDream parameters

Scenes of XenoDream, a program for Windows that makes three-dimensional fractals and other shapes. The user puts simple shapes on the screen, repeats them and bends them, and the program draws the result from very many points. The file holds the settings and not the points.

## How to recognise it

By TrID's list, made from 8 files, the file starts with `XenoDreamPar` and has a dot at offset 13. It is mostly names of settings, among them `ProgramVersion`, `ViewOrientation` and `HolonCastShadows` (TrID ignores the case of the letters).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XenoDream 2.7 (Windows, closed) | the program itself; it saves pictures and exports meshes and point clouds |
| XenoDream X (Windows 7 and later, closed) | the newer program; it imports these files, but by its maker "with variable success" |

## Documentation

No description of the file was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xep.trid.xml), from 8 files
- [XenoDream 2.7](https://www.xenodream.com/xenodream2.htm) at the maker's site
- [XenoDream 2.7 and XenoDream X compared](https://www.xenodream.com/xenodreamdifferences.htm)
- [Help of version 2.7](https://www.xenodream.com/downloads/XD27Help.pdf) (not checked: the site refuses automated readers)
- [Using XenoDream 2.7](https://www.xenodream.com/downloads/UsingXD27.pdf) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

- [Trial versions](https://www.xenodream.com/downloads.htm) of XenoDream 2.7 (8.5 MB) and XenoDream X (18 MB), without a time limit. They can't save pictures, but they save parameter files

Neither was opened for this page.

## Related formats

- [Ultra Fractal fractal](../u/ultra-fractal.md): another fractal program; XenoDream 2.7 can export to it and reads its colour gradients
- [Fractal flame parameters](../f/fractal-flame.md): another way to draw a fractal from many points

## Technical specification

The layout isn't known beyond what TrID shows. The trial of version 2.7 can write parameter files, so samples with one known change each would be easy to make.

## Open questions and notes

- Development of the first program stopped at version 2.7. Not everything in its files has a match in XenoDream X: by the maker, some shapes, colours and lights differ.

## Sources

- Date: no source
- [Products of XenoDream Software](https://www.xenodream.com/products.htm)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xep.trid.xml)
- [XenoDream 2.7](https://www.xenodream.com/xenodream2.htm)
- [XenoDream 2.7 and XenoDream X compared](https://www.xenodream.com/xenodreamdifferences.htm)
