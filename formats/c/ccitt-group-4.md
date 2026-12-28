---
id: ccitt-group-4
name: "CCITT Group 4"
also_known_as: ["T.6", "G4", "Fax4", "MMR"]
kinds: ["fax or scanned page"]
extensions: ["g4"]
mime_types: []
platforms: []
developers: ["CCITT", "ITU"]
first_released: "~1984"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: "CCITT Group 4"
  pronom: ["x-cmp/15"]
  wikidata: []
  loc: ["fdd000136"]
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# CCITT Group 4

CCITT Group 4 is a widely-used lossless compression algorithm for bitonal images. It is also known as T6, T.6, Fax4, G4, Group 4, or ITU-T Fax Group 4. It is frequently used in [TIFF](../t/tiff.md) images created by scanning bitonal images.

It uses [Modified Modified READ](https://fileformats.archiveteam.org/wiki/Modified_Modified_READ) (MMR) compression. MMR is probably another synonym for CCITT Group 4.

## How to recognise it

There is no signature and no header.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| T.6 (11/88) | November 1988 | The text in force | [ITU](https://www.itu.int/rec/T-REC-T.6/en) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)

## Documentation

- [ITU-T Recommendation T.6](https://www.itu.int/rec/T-REC-T.6/en)
- [Wikipedia: Group 4 compression](https://en.wikipedia.org/wiki/Group_4_compression)

## Samples

- [G4.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FG4.TIF), [CCITT_1.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FCCITT_1.TIF), [MARBLES.G4](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFAX%2FMARBLES.G4): TIFF files packed this way, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

There is no original program: the method was written as a standard for fax machines.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the older method it is based on
- [TIFF](../t/tiff.md): compression code 4 is this packing
- [CALS raster](../c/cals-raster.md), [SPIFF](../s/spiff.md) and PDF also use it

## Technical specification

From Wikipedia. Every line is stored as the difference from the line above, as in the two-dimensional kind of Group 3, but without codes for the end of a line. A page with text usually shrinks to about a twentieth. A pattern of single dots can make the file larger than the plain picture.

## Open questions and notes

- a bare Group 4 stream has no size in it, so ImageMagick needs it from the user

## Sources

- Date: [ITU](https://www.itu.int/rec/T-REC-T.6/en) (the text in force is from November 1988)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCITT_Group_4), CC0
- [im: `coders/fax.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/fax.c)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
