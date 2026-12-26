---
id: lightroom-preview-lrprev
name: "Adobe Lightroom preview (LRPREV)"
also_known_as: ["LRPREV"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["lrprev"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "official document"]
---

# Adobe Lightroom preview (LRPREV)

The previews that Lightroom keeps for a photo: the same picture as JPEG in several sizes, one file for each photo. They lie in a folder with the ending `.lrdata`.

## How to recognise it

`AgHg` at the start.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| - [lrprev-extract](https://github.com/fdenivac/lrprev-extract) | lists the sizes and takes a picture out |
| - [LR Preview JPEG Extractor](https://github.com/ibips/lrprev-extract) | takes the largest picture out |
| - [LRPREV-Extract](https://github.com/nkneer/LRPREV-Extract) | the same |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- lrprev-extract, [lrprev.py](https://github.com/fdenivac/lrprev-extract/blob/171ccdf030cbd7b74157a3f9832d51898d53b50f/lrprev.py): code of a reader for the whole layout
- LR Preview JPEG Extractor, [lrprev-extract.py](https://github.com/ibips/lrprev-extract/blob/d0a087810b1de3820a515fa6308a9414776d2d87/lrprev-extract.py): searches for the marks of JPEG
- LRPREV-Extract, [LRPREV-Extract.py](https://github.com/nkneer/LRPREV-Extract/blob/20220c3111b8df46b35d6ca6dc5e27516fe8bca3/LRPREV-Extract.py): searches for the name `level_`

## Samples

None recorded yet.

## Original software

- Adobe Lightroom

## Related formats

- [JPEG](../j/jpeg.md)

## Technical specification

The file is a row of sections. Numbers have the high byte first.

| Offset in the section | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `AgHg` |
| 4 | 2 | size of the head h, counted from the start of the section |
| 6 | 1 | version |
| 7 | 1 | kind |
| 8 | 8 | size of the data |
| 16 | 8 | size of the filling behind the data |
| 24 | h − 24 | name, ends with 0 |
| h | | the data, then the filling |

The next section follows straight after the filling.

- The section `header` is a text in the language Lua. After 10 characters, which name a variable, comes a table. Its field `levels` lists the sizes, each with `width` and `height`.
- The sections `level_1`, `level_2` and so on are JPEG files. The number n belongs to entry n of the list, counted from 1. The largest picture is the last.

## Open questions and notes

- The file name contains the identifier of the photo (36 characters). It leads to the photo in the catalogue `.lrcat`, an SQLite database: table `AgLibraryFile`, field `id_global`.

## Sources

- Date: no source
- [lrprev.py](https://github.com/fdenivac/lrprev-extract/blob/171ccdf030cbd7b74157a3f9832d51898d53b50f/lrprev.py)
- [lrprev-extract.py](https://github.com/ibips/lrprev-extract/blob/d0a087810b1de3820a515fa6308a9414776d2d87/lrprev-extract.py)
- [LRPREV-Extract.py](https://github.com/nkneer/LRPREV-Extract/blob/20220c3111b8df46b35d6ca6dc5e27516fe8bca3/LRPREV-Extract.py)
