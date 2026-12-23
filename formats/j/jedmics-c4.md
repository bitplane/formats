---
id: jedmics-c4
name: "JEDMICS C4"
also_known_as: []
kinds: ["raster"]
extensions: ["c4", "ct4"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "JEDMICS C4"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "samples", "reverse engineering"]
---

# JEDMICS C4

JEDMICS C4 is a bi-level raster image file format. It is also known by other names, such as EDMICS C4. It was incorporated into [CALS raster](../c/cals-raster.md) as CALS Raster Type 4.

The name comes from an entity named JEDMICS (Joint Engineering Data Management Information and Control System), which is related in some way to the U.S. Department of Defense.

It was designed by Image Machines Corporation. See also [TG4 (Image Machines)](../t/tg4-image-machines.md).

## How to recognise it

Files begin with (hex) bytes `80 00 00 00`. The byte at offset 36 is `04` or `06`. See the "Header Error Conditions" section of the specification for more constraints.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)

## Documentation

- [MIL-PRF-28002C](http://www.navsea.navy.mil/nswc/carderock/tecinfsys/cal-std/doc/28002c.pdf) Appendix B
- <https://www.jedmics.net/public/C4-Img-Spec.pdf>

- Notes: MIL-PRF-28002C Appendix B, and the C4 image specification from JEDMICS

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CALS raster](../c/cals-raster.md)
- [TG4 (Image Machines)](../t/tg4-image-machines.md)
- TG4 (Image Machines), CALS raster type 4

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Files have a 128-byte header, followed by a tile index, followed by the pixel data in the form of a set of 512×512-pixel tiles. Each tile is compressed with [CCITT Group 4](../c/ccitt-group-4.md), or is uncompressed.

## Open questions and notes

- PNGCrushCS's EdmicsC4 entry says "a file another program wrote is not expected to open"
- not credited

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JEDMICS_C4), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 134
- <https://www.jedmics.net/public/C4-Img-Spec.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/EdmicsC4`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/EdmicsC4)
