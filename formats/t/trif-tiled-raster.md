---
id: trif-tiled-raster
name: "TRIF (Tiled Raster Interchange Format)"
also_known_as: ["TRIF", "Tiled Raster Interchange Format", "TTG/87-42"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Tiling Task Group"]
first_released: "1987"
date_basis: "sourced: version 1.0, 30 September 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["extension", "samples", "original software", "software that opens it"]
---

# TRIF (Tiled Raster Interchange Format)

Large engineering drawings in black and white, cut into square tiles. A program can so show one part of a drawing without reading the rest. A group of companies and offices of the American government, the Tiling Task Group, made the format. The National Bureau of Standards sponsored it.

## How to recognise it

There is no fixed mark. The data are ASN.1 elements, and the first one, the document profile, has the byte `A0`. The example in the specification starts with `A0 07 A2 05 A5 03 81 01 0A`. Later come elements with `A2` (page and tiles) and `A3` (content).

## Versions and variants

| Version | Date |
|---|---|
| 1.0, document TTG/87-42, revision 1.2 | 30 September 1987 |
| 2.0, document TTG/88-14, proposed as an addition to ISO 8613-7 | February 1988 |

The group later made its format a profile of the Office Document Architecture (ODA, ISO 8613). The American military standard MIL-R-28002A names this work as its raster file type II.

## What opens it

| Program | What it does |
|---|---|
| Nothing found | only the documents were found |

## Documentation

- [A collection of technical studies completed for the CALS program, 1987](https://archive.org/details/collectionoftech8837kemm): has the whole specification of version 1.0
- [Standards for the interchange of large format tiled raster documents](https://archive.org/details/standardsforinte8840spie): the work after version 1.0
- [Tiled raster graphics and MIL-R-28002A, 1991](https://archive.org/details/DTIC_ADA261244): history and the later form
- [Document interchange standards, 1988](https://archive.org/details/documentintercha8838moli): a short entry about version 2.0

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. No page of the maker about it is known.

## Related formats

- [CALS raster](../c/cals-raster.md): raster type I of the same military standard
- [CCITT Group 4](../c/ccitt-group-4.md): the packing of the tiles

## Technical specification

- The numbers and lists are coded as ASN.1 (ISO 8824 and 8825).
- One page is one picture with one bit for each point.
- Tiles are 512 by 512 points. Up to 980 tiles must be possible for a page.
- Each tile is packed as CCITT Group 4 (T.6) or is a plain bitmap. In T.6 data the first bit of each eight is the lowest bit of the byte. In a plain bitmap it can be the highest or the lowest; the file says which.
- In version 2.0 a tile can be missing, or be marked as all black or all white.
- 200 points to the inch is the basic resolution; others can be agreed on.
- Places and sizes are counted in units of 1/1200 inch.

## Open questions and notes

The specification is about data that are sent, and names no file ending. No real file was found. Not checked: a list of file endings gives `.trif`.

## Sources

- [A collection of technical studies completed for the CALS program, 1987](https://archive.org/details/collectionoftech8837kemm)
- [Standards for the interchange of large format tiled raster documents](https://archive.org/details/standardsforinte8840spie)
- [Tiled raster graphics and MIL-R-28002A, 1991](https://archive.org/details/DTIC_ADA261244)
- [Document interchange standards, 1988](https://archive.org/details/documentintercha8838moli)
