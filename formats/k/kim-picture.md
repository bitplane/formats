---
id: kim-picture
name: "KIM picture (PC-98)"
also_known_as: ["KIM", "KRC", "HGR"]
kinds: ["raster"]
extensions: ["kim", "krc", "hgr"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: FGHI at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering", "developer"]
---

# KIM picture (PC-98)

Pictures with 16 colours for the PC-98, NEC's Japanese computer. The converter FGHI writes them from full-colour pictures. It names KIM and KRC in one breath, and HGR beside them.

## How to recognise it

Only the names KIM, KRC and HGR are known. Most likely they are the endings as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FGHI](https://www.vector.co.jp/soft/dos/art/se019809.html) by Akira Iritani (PC-98, closed) | writes them |

## Documentation

No description was found.

- [FGHI at Vector](https://www.vector.co.jp/soft/dos/art/se019809.html), in Japanese

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Q0](../q/q0.md): one of the full-colour formats that FGHI reads
- [PC-98 full-colour RGB (PHOTOPAQ-98, GV-98)](../p/pc-98-full-colour-rgb.md): another

## Technical specification

16 colours, since FGHI makes them by bringing full-colour pictures down to 16. Nothing else is known.

## Open questions and notes

- Which program they come from, and how the three differ
- TrID, a weak source, knows a [KiT Image](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kim-kit.trid.xml) with the ending `.kim`. It begins with `-k3-` in 13 files, and the remark says that KiT was a Japanese program of the PC-98 for presentations, from the middle of the 1990s. Whether that is the same format is not known

## Sources

- Date: [FGHI 2.0 at Vector](https://www.vector.co.jp/soft/dl/dos/art/se019809.html), whose file `fghi200.lzh` is of 20 April 1995
- [FGHI at Vector](https://www.vector.co.jp/soft/dos/art/se019809.html)
