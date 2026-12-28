---
id: sqray-sdpc
name: "SQRAY slide scan (SDPC)"
also_known_as: ["TEKSQRAY slide"]
kinds: ["scientific or geospatial"]
extensions: ["sdpc"]
mime_types: []
platforms: []
developers: ["Shenzhen Shengqiang Technology"]
first_released: "<=2022"
date_basis: "sourced limit: [opensdpc](https://github.com/WonderLandxD/opensdpc/tree/a07579eedde1dffddf8fa712ef236b97ca8cfc55), whose first change is of 29 August 2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SQRAY slide scan (SDPC)

Very large pictures of microscope slides, from the scanners of the Chinese maker Shengqiang, sold as SQRAY and TEKSQRAY. The picture is kept at several sizes, each cut into tiles.

## How to recognise it

The file begins with `SQ`, followed by a version number as text, for example `SQ1.1.9.0430` or `SQ1.0.0.0620`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [QuPath SDPC extension](https://github.com/zindy/qupath-extension-sdpc/blob/64319a06d2ecd10c7df534dec96b0fa9fb9ccbc2/README.md) (Java) | reads slides whose tiles are HEVC, on its own |
| [opensdpc](https://github.com/WonderLandxD/opensdpc/blob/a07579eedde1dffddf8fa712ef236b97ca8cfc55/README.md) (Python) | reads it with the maker's closed library |
| [OpenSqray](https://github.com/SuooL/opensqray/blob/27095586fc246d3c23725637cd3799f10a492c8e/docs/sdpc-format-notes.md) (Python) | reads the header and the small JPEG pictures; needs the maker's library for the slide itself |

## Documentation

- [QuPath SDPC extension: SdpcFile.java](https://github.com/zindy/qupath-extension-sdpc/blob/64319a06d2ecd10c7df534dec96b0fa9fb9ccbc2/src/main/java/qupath/ext/sdpc/SdpcFile.java): a reader, with the layout in its comments
- [OpenSqray: SDPC format notes](https://github.com/SuooL/opensqray/blob/27095586fc246d3c23725637cd3799f10a492c8e/docs/sdpc-format-notes.md): the header, worked out from two files

## Samples

- [20220514_145829_0.sdpc](https://github.com/WonderLandxD/opensdpc/blob/a07579eedde1dffddf8fa712ef236b97ca8cfc55/data/20220514_145829_0.sdpc) in opensdpc, a slide at 40 times, 26880 by 21504 pixels

## Original software

- [SQRAY's viewer](http://web.archive.org/web/20221225153825/https://www.sqray.com/yprj), in Chinese. The maker's page of 2022 leads to the download at Baidu, which wasn't tried. The viewer comes with a sample slide

## Related formats

- [Aperio SVS](../a/aperio-svs.md), [Hamamatsu NDPI](../h/hamamatsu-ndpi.md) and [MIRAX slide (MRXS)](../m/mirax-mrxs.md): slides of other makers

## Technical specification

The maker has not published the format. The programmers above worked it out from files. Numbers are little-endian.

**Header, 156 bytes**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `SQ` |
| 2 | 16 | version, as text |
| 18 | 4 | size of the header, 156 |
| 22 | 8 | size of the file |
| 38 | 4 | number of picture sizes |
| 42, 46 | 4 each | width and height of the full picture |
| 50, 54 | 4 each | width and height of a tile |
| 58, 62 | 4 each | width and height of the small preview |
| 76 | 8 | size of a pixel, as a 64-bit float |
| 84 | 4 | magnification, for example 40 |
| 104 | 1 | how the tiles are packed; 4 is HEVC |

**After the header** come JPEG pictures of the label and of the whole slide.

**Each picture size** has a block of 122 bytes that begins with `IF`. It gives the number of tiles, the columns and rows, the scale, and where the next block is. Then comes a 32-bit size for each tile, and then the tiles, row by row. A tile is one HEVC frame. Tiles at the edge are filled up to full size.

## Open questions and notes

- Files with other values at offset 104 may exist. OpenSqray's notes look for tiles packed as JPEG. The QuPath extension refuses everything but HEVC.
- The maker offers a viewer for Windows, according to opensdpc.

## Sources

- [QuPath SDPC extension: SdpcFile.java](https://github.com/zindy/qupath-extension-sdpc/blob/64319a06d2ecd10c7df534dec96b0fa9fb9ccbc2/src/main/java/qupath/ext/sdpc/SdpcFile.java)
- [OpenSqray: SDPC format notes](https://github.com/SuooL/opensqray/blob/27095586fc246d3c23725637cd3799f10a492c8e/docs/sdpc-format-notes.md)
