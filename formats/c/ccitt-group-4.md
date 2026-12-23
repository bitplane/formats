---
id: ccitt-group-4
name: "CCITT Group 4"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CCITT Group 4"
  pronom: ["x-cmp/15"]
  wikidata: []
  loc: ["fdd000136"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "samples"]
---

# CCITT Group 4

CCITT Group 4 is a widely-used lossless compression algorithm for bitonal images. It is also known as T6, T.6, Fax4, G4, Group 4, or ITU-T Fax Group 4. It is frequently used in [TIFF](../t/tiff.md) images created by scanning bitonal images.

It uses [Modified Modified READ](https://fileformats.archiveteam.org/wiki/Modified_Modified_READ) (MMR) compression. MMR is probably another synonym for CCITT Group 4.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (specify the file format as "GROUP4")

## Documentation

- [T.6 : Facsimile coding schemes and coding control functions for Group 4 facsimile apparatus](http://www.itu.int/rec/T-REC-T.6-198811-I/en)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

In a [TIFF](../t/tiff.md) file, compression type 4 is CCITT Group 4.

Other formats that can use CCITT Group 4 compression include [PDF](https://fileformats.archiveteam.org/wiki/PDF) and [SPIFF](../s/spiff.md).

- [CCITT Group 3](../c/ccitt-group-3.md)

## Technical specification

Not written yet.

## Open questions and notes

- a bare Group 4 stream has no size in it, so ImageMagick needs it from the user

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCITT_Group_4), CC0
- [im: `coders/fax.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/fax.c)
