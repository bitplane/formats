---
id: hyperspot-tix
name: "HyperSPOT picture (TIX)"
also_known_as: ["TIX"]
kinds: ["raster"]
extensions: ["tix"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "<=1992"
date_basis: "sourced limit: a magazine that names the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# HyperSPOT picture (TIX)

Pictures made with the old version of HyperSPOT, a program for the FM Towns, a Japanese home computer by Fujitsu. HyperSPOT came with the paint program [TownsPAINT](../t/townspaint-picture.md) and brings a picture down to fewer colours. By a loader's page they are a kind of TIFF.

## How to recognise it

The ending is `.tix`. Inside, by the loader's page, the file is a TIFF.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TIFDIR](https://www.vector.co.jp/soft/towns/art/se019243.html) (FM Towns, closed) | shows them, together with other picture files of the FM Towns |

## Documentation

No description was found. The page of TIFDIR has a short remark on the format.

- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html), in Japanese
- [Oh! FM TOWNS, November 1992](https://archive.org/details/oh-fmtowns-1992-11), in Japanese: what HyperSPOT is for

## Samples

None recorded yet.

## Original software

HyperSPOT came with TownsPAINT. Discs of four versions of that program are linked on the page [TownsPAINT picture](../t/townspaint-picture.md); the latest is [Towns Paint V1.1 L22](https://archive.org/download/noaen-redump-fujitsu-fm-towns/Towns%20Paint%20V1.1%20L22%20%28Japan%29.7z) (11.9 MB). They were not opened, so it isn't known which of them hold HyperSPOT.

## Related formats

- [TIFF](../t/tiff.md): what is inside
- [TownsPAINT picture (P16, P25, P32)](../t/townspaint-picture.md): read by the same loader

## Technical specification

A TIFF, by the page of TIFDIR. The same page says that TIFF files made with programs of the FM Towns have some variants of their own. What they are, it does not say.

## Open questions and notes

- How a `.tix` file differs from a common TIFF
- The maker is that of TownsPAINT, which HyperSPOT came with

## Sources

- Date: [Oh! FM TOWNS, November 1992](https://archive.org/details/oh-fmtowns-1992-11)
- [Set of FM Towns discs](https://archive.org/details/noaen-redump-fujitsu-fm-towns): list of its files
- [TIFDIR 4.3 at Vector](https://www.vector.co.jp/soft/dl/towns/art/se019243.html)
- [TIFDIR at Vector](https://www.vector.co.jp/soft/towns/art/se019243.html)
- Maker: [FM Towns Super Book](https://archive.org/details/FMTOWNSSUPERBOOK1992), 1992, in Japanese, which counts TownsPAINT among Fujitsu's own software
