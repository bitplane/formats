---
id: townspaint-picture
name: "TownsPAINT picture (P16, P25, P32)"
also_known_as: ["P16", "P25", "P32"]
kinds: ["raster"]
extensions: ["p16", "p25", "p32"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "<=1992"
date_basis: "sourced limit: a book that names the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# TownsPAINT picture (P16, P25, P32)

Pictures of TownsPAINT, Fujitsu's own paint program for its FM Towns, a Japanese home computer. The program also uses TIFF. Its own format keeps the objects in a picture as well, and no other graphics editor could use it. The numbers in the endings probably stand for 16, 256 and 32,768 colours, the picture modes of that machine.

## How to recognise it

Only the endings `.p16`, `.p25` and `.p32` are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TownsPAINT (FM Towns, closed) | the program itself |
| [TIFDIR](https://www.vector.co.jp/soft/towns/art/se019243.html) (FM Towns, closed) | shows them, but leaves out objects placed in the picture |

## Documentation

No description was found.

- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html), in Japanese
- [新 FM TOWNS スーパーブック](https://archive.org/details/FMTOWNSSUPERBOOK1992) (New FM Towns Super Book, December 1992), in Japanese: what the format keeps, and which program doesn't read it. There is a [Spanish translation](https://archive.org/details/fm-towns-super-book-1992-spanish-translation)

## Samples

- [FM Towns Marty 1 Free Software Collection](https://archive.org/details/fm-towns-marty-1-free-software-collection) (1993) at the Internet Archive has one `.P16` file under `CHIHIRO/16_MODE/RUMIKO` and six `.P32` files under `CHIHIRO/32KMODE`, in the folders `FUMIKO`, `MASAMI` and `MIYAKO`. Pictures of the same names are next to them as TIFF

## Original software

Four versions of the program disc are in a [set of FM Towns discs](https://archive.org/details/noaen-redump-fujitsu-fm-towns) at the Internet Archive, each as a 7z archive with an image of the CD:

- [Towns Paint V1.1 L10](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20V1.1%20L10%20%28Japan%29.7z) (3.0 MB)
- [Towns Paint V1.1 L20](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20V1.1%20L20%20%28Japan%29.7z) (8.1 MB)
- [Towns Paint V1.1 L21](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20V1.1%20L21%20%28Japan%29.7z) (10.4 MB)
- [Towns Paint V1.1 L22](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20V1.1%20L22%20%28Japan%29.7z) (11.9 MB)

None of them was opened for this page. The book named above lists V1.1 L22, and says that the manuals were sold separately.

## Related formats

- [FM Towns TownsPaint II](../f/fm-towns-townspaint-ii.md): the format of the next version
- [HyperSPOT picture (TIX)](../h/hyperspot-tix.md): read by the same loader

## Technical specification

The file holds a picture and can also hold objects, which the loader ignores. Nothing else is known.

## Open questions and notes

- The layout
- Whether the numbers mean the count of colours, as supposed here. On the disc with the samples the `.P16` file is in a folder `16_MODE` and the `.P32` files are in a folder `32KMODE`, which fits
- TownsPAINT also writes files for its own tools: `.T16` for patterns, `.BPN` for pens and `.HPN` for hatching, by the book on [Towns GEAR V2.1](https://archive.org/details/FUJITSUFMTOWNSTownsGEARTownsV2.11994)

## Sources

- Date and maker: [新 FM TOWNS スーパーブック](https://archive.org/details/FMTOWNSSUPERBOOK1992), of 18 December 1992, and its [Spanish translation](https://archive.org/details/fm-towns-super-book-1992-spanish-translation)
- [TIFDIR 4.3 at Vector](https://www.vector.co.jp/soft/dl/towns/art/se019243.html)
- [Set of FM Towns discs](https://archive.org/details/noaen-redump-fujitsu-fm-towns): list of its files
- [Towns GEAR V2.1](https://archive.org/details/FUJITSUFMTOWNSTownsGEARTownsV2.11994), Fujitsu, 1994
- [FM Towns Marty 1 Free Software Collection](https://archive.org/details/fm-towns-marty-1-free-software-collection): list of its files
- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html)
