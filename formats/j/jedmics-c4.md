---
id: jedmics-c4
name: "JEDMICS C4"
also_known_as: ["EDMICS C4", "CALS Raster Type 4"]
kinds: ["raster"]
extensions: ["c4", "ct4"]
mime_types: []
platforms: []
developers: ["Image Machines Corporation"]
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "JEDMICS C4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# JEDMICS C4

JEDMICS C4 is a black-and-white format for scanned engineering drawings, developed by Image Machines Corporation of Herndon, Virginia. It is used by JEDMICS, the US Department of Defense's store of engineering drawings (Joint Engineering Data Management Information and Control System), and became type 4 of [CALS raster](../c/cals-raster.md).

## How to recognise it

Files begin with (hex) bytes `80 00 00 00`. The byte at offset 36 is `04` or `06`. See the "Header Error Conditions" section of the specification for more constraints.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MIL-PRF-28002C, Appendix B | 30 September 1997 | First published description found | [JEDMICS specification](https://www.jedmics.net/public/C4-Img-Spec.pdf) |
| Specification 1.0 | 8 April 2002 | Replaces Appendix B. Preview is either 0 or 6 tiles, tile index order is stated, any non-zero value marks an uncompressed tile, the QA flag is dropped | [JEDMICS specification](https://www.jedmics.net/public/C4-Img-Spec.pdf) |

A file has format code 4 when it holds up to 252 tiles and 6 when it holds more.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| Image Alchemy 1.10 (closed) | reads and writes; shows the small preview as page 2 |
| Konvertor | named by the ArchiveTeam wiki; not checked |
| PNGCrushCS | has a writer, but its notes say "a file another program wrote is not expected to open" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JEDMICS C4 Compressed Image File Format Technical Specification](https://www.jedmics.net/public/C4-Img-Spec.pdf), version 1.0, 2002: complete, and cleared for public release
- [MIL-PRF-28002C](http://www.navsea.navy.mil/nswc/carderock/tecinfsys/cal-std/doc/28002c.pdf), Appendix B: the older description
- [Image Alchemy 1.10 Addendum](https://archive.org/details/manualzilla-id-5942068) (1997), page 38: what the program does with these files
- [The Economic Benefits of Advanced Product Data](https://archive.org/details/DTIC_ADA377031) (1999), a report for the US Department of Defense. Most data in JEDMICS is in this format, it says

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CALS raster](../c/cals-raster.md): C4 is its type 4
- [TG4 (Image Machines)](../t/tg4-image-machines.md): same maker and same tile compression, different header
- Tiled TIFF 6.0: the specification calls the structure very similar
- [CCITT Group 4](../c/ccitt-group-4.md): the tile compression

## Technical specification

A 128-byte header, a tile index, the tiles, then optionally a preview index and six preview tiles. Integers are a mix of little-endian and big-endian.

| Offset | Size | Field |
|---|---|---|
| 0 | 4, little | tile index offset, always 128 |
| 4 | 2, little | height in pixels |
| 6 | 2, little | width in bytes |
| 8 | 4, big | offset of the tiles |
| 12 | 1 | number of tiles, or 0 if more than 252 |
| 14 | 4, little | preview index offset, 0 for none |
| 18 | 2 + 2, little | preview height, preview width in bytes |
| 22 | 4, big | preview data offset |
| 26 | 1 | preview tiles: 0 or 6 |
| 36 | 1 | format: 4, or 6 above 252 tiles |
| 38 | 2, big | dots per inch; 0 or above 400 means 200 |
| 41 | 80 | text from the aperture card |

Each index entry is 4 bytes: tile number, a flag set when the tile is stored uncompressed, and the tile's size (little-endian). Tiles are 512 × 512 pixels, numbered left to right and top to bottom. Each is compressed on its own with Group 4, or stored raw as 32,768 bytes when that would be smaller. A 1 is black, and the leftmost pixel is in the highest bit. With more than 252 tiles the tile numbers are all 0, and the entries are in the order of the tiles.

## Open questions and notes

- No open reader was found, although the layout is fully published and simple.
- The program it came from was Image Machines' IMageCenter; the specification lists its 1991 user's guide.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JEDMICS_C4), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 134
- <https://www.jedmics.net/public/C4-Img-Spec.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/EdmicsC4`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/EdmicsC4)
- Date: Appendix B of MIL-PRF-28002C is dated 30 September 1997 in the JEDMICS specification
- [Image Alchemy 1.10 Addendum](https://archive.org/details/manualzilla-id-5942068)
