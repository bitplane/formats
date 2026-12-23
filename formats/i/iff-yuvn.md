---
id: iff-yuvn
name: "IFF YUVN"
also_known_as: []
kinds: ["raster"]
extensions: ["yuvn"]
mime_types: []
platforms: ["Amiga"]
developers: ["MacroSystem"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffYUVN"]
opened_by: "nothing found"
status: researched
needs: ["date", "original software", "samples"]
---

# IFF YUVN

YUVN keeps pictures for television work on the Amiga. It stores brightness and colour apart, as TV systems do. It comes from MacroSystem in Germany.

## How to recognise it

An IFF file with `YUVN` at offset 8. TrID's 3 files begin with `FROM`, not the usual `FORM`.

## Versions and variants

The header has a mode, such as 400 (grey), 411, 422 or 444. It tells how much colour information there is (AmigaOS wiki).

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | depth unclear |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AmigaOS wiki: YUVN](https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [ILBM](../i/ilbm.md): the family

## Technical specification

From the AmigaOS wiki: a header `YCHD` with the width, height and mode. The brightness is in `DATY`, and the two colour parts are in `DATU` and `DATV`. In mode 422 there is one colour value for two pixels, and in mode 411 for four.

## Open questions and notes

- a published chunk description exists, so this is a reader to write and not a puzzle

## Sources

- Date: no source
- [dexvert: `SUPPORTED.md`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md)
- <https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data>
- [AmigaOS wiki: YUVN](https://wiki.amigaos.net/wiki/YUVN_IFF_YUV_Image_Data)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF YUVN bitmap)
