---
id: sketchblock
name: "SketchBlock project"
also_known_as: ["SketchBlock path", "SketchBlock brush", "SketchBlock palette"]
kinds: ["raster", "vector"]
extensions: ["skprj", "skpath", "skpl", "skbr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Andy Broad"]
first_released: "<=2012"
date_basis: "sourced limit: first release of SketchBlock, 30 January 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# SketchBlock project

Files of SketchBlock, a paint program for AmigaOS 4.1 by Andy Broad, with layers and with paths drawn as lines. There is one kind of file for a whole picture, and others for a path, a palette and a brush.

## How to recognise it

By TrID's list, all four are ZIP files (`PK`), told apart by the name of a file inside:

| Ending | Contents | File inside | Made from |
|---|---|---|---|
| `.skprj` | project | `sketch.xml` | 10 files |
| `.skpath` | path | `path.xml`, as the first | 4 files |
| `.skpl` | palette | `palette.xml`, as the first | 10 files |
| `.skbr` | brush | `brush.xml` | 26 files |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SketchBlock (AmigaOS 4.1, closed) | the program itself; it exports JPEG, JPEG 2000, PNG, ILBM and icons, and prints to PostScript, EPS and PDF |

## Documentation

- [Guide to SketchBlock 3.4](https://www.broad.ology.org.uk/amiga/sketchblock/) by its author: how the program is used, not how the files are stored
- [TrID's definition of the project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skprj.trid.xml), from 10 files
- [TrID's definition of the path](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skpath.trid.xml), from 4 files
- [TrID's definition of the palette](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skpl.trid.xml), from 10 files
- [TrID's definition of the brush](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skbr.trid.xml), from 26 files

## Samples

None recorded yet.

## Original software

The [author's page](https://www.broad.ology.org.uk/amiga/sketchblock/) says where to get it:

- version 2.6 at [OS4Depot](http://os4depot.net/?function=showfile&file=graphics/edit/sketchblock.lha) (21 May 2014), which the author calls a basic demo
- version 3, "Professional Edition", for sale in the AmiStore

## Related formats

- [ILBM](../i/ilbm.md): the Amiga's own picture format, one of the exports

## Technical specification

A ZIP file with an XML file as its main part, so any ZIP program takes it apart, and the XML can be read as text. The names used in the XML aren't described anywhere that was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the author's page](https://www.broad.ology.org.uk/amiga/sketchblock/), which gives the first release as 30 January 2012
- [TrID's definition of the project](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skprj.trid.xml)
- [TrID's definition of the path](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skpath.trid.xml)
- [TrID's definition of the palette](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skpl.trid.xml)
- [TrID's definition of the brush](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skbr.trid.xml)
