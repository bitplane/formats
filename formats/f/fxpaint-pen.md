---
id: fxpaint-pen
name: "fxPAINT pen"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Felix Schwarz"]
first_released: "<=1999"
date_basis: "sourced limit: the file dates on the CD of version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# fxPAINT pen

Pens of fxPAINT, a paint and photo program for the Amiga. A pen can look like chalk or pencil, or can be a piece cut out of another picture.

## How to recognise it

The file starts with `FXPPEN` and a line feed (0A, hexadecimal), by TrID's list. The pens on the program's CD have no ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| fxPAINT (Amiga, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fxpaint-pens.trid.xml), from 4 files
- [Announcement of fxPAINT](https://aminet.net/package/docs/anno/fxPAINT_anno) of July 1999 at Aminet: what the program does. The first full version was planned for the same year, on CD
- The guide on the [CD](https://archive.org/details/fx-paint-1.0), `InstallData/Docu/English/fxPAINT.guide`: how to make a pen. A pen has a name, a size and a density. The file is not described

## Samples

The [CD of fxPAINT 1.0](https://archive.org/details/fx-paint-1.0) has four pens in the folder `InstallData/fxPAINTData/fxPAINT/Storage/Creation/Pens`: `Central`, `Chimney`, `Explosion` and `Flames`, of 77 to 83 bytes. Pictures with the same names lie in the folder `Brushes` next to it.

## Original software

- [fxPAINT 1.0](https://archive.org/details/fx-paint-1.0) (1999), the CD, at the Internet Archive. It also has a guide, and files for people who write plug-ins
- [Demo of fxPAINT 1.0](https://aminet.net/package/gfx/edit/fxPAINT10Demo) at Aminet

The [announcement](https://aminet.net/package/docs/anno/fxPAINT_anno) has pictures of the program. Only the list of files on the CD and its guide were read for this page.

## Related formats

- [AnimBrush](../a/animbrush.md): brushes of another paint program of the Amiga

## Technical specification

Only the first 7 bytes are known. The words `CREATION`, `BRUSHES` and `STORAGE` stand in all four files that TrID's list was made from.

## Open questions and notes

None recorded yet.

## Sources

- Date: [fxPAINT 1.0](https://archive.org/details/fx-paint-1.0), list of files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fxpaint-pens.trid.xml)
- [Announcement of fxPAINT](https://aminet.net/package/docs/anno/fxPAINT_anno)
- The guide on that CD, `fxPAINT.guide`
