---
id: townspaint-picture
name: "TownsPAINT picture (P16, P25, P32)"
also_known_as: ["P16", "P25", "P32"]
kinds: ["raster"]
extensions: ["p16", "p25", "p32"]
mime_types: []
platforms: ["FM Towns"]
developers: []
first_released: "<=1994"
date_basis: "sourced limit: TIFDIR at Vector"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "reverse engineering"]
---

# TownsPAINT picture (P16, P25, P32)

Pictures of TownsPAINT, a paint program for the FM Towns, a Japanese home computer by Fujitsu. The numbers in the endings probably stand for 16, 256 and 32,768 colours, the picture modes of that machine.

## How to recognise it

Only the endings `.p16`, `.p25` and `.p32` are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TIFDIR](https://www.vector.co.jp/soft/towns/art/se019243.html) (FM Towns, closed) | shows them, but leaves out objects placed in the picture |

## Documentation

No description was found.

- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html), in Japanese

## Samples

None recorded yet.

## Original software

No copy of TownsPAINT was found, by its name, at the Internet Archive or on the web.

## Related formats

- [FM Towns TownsPaint II](../f/fm-towns-townspaint-ii.md): the format of the next version
- [HyperSPOT picture (TIX)](../h/hyperspot-tix.md): read by the same loader

## Technical specification

The file holds a picture and can also hold objects, which the loader ignores. Nothing else is known.

## Open questions and notes

- The layout
- Whether the numbers mean the count of colours, as supposed here

## Sources

- Date: [TIFDIR 4.3 at Vector](https://www.vector.co.jp/soft/dl/towns/art/se019243.html), whose file `tifdir43.lzh` is of 23 December 1994
- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html)
