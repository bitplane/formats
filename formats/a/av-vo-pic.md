---
id: av-vo-pic
name: "AV_VO picture (.pic)"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["MS-DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# AV_VO picture (.pic)

Screen pictures of 320 × 200 pixels with 256 colours that some demonstration programs for PCs with VGA graphics used. The program behind them was not found; the name of this page is the mark at the start of the file.

## How to recognise it

The file starts with `AV_VO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the size. Its author writes that he never saw a description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file has the pixels of a VGA screen of 320 × 200, one byte each and not packed, and a palette of 256 colours chosen from 2^24. The place and the layout of the palette were not found.

## Open questions and notes

- No other reader was found. Code search is no help here, since it takes the mark apart into two common words.

## Sources

- Date: no source
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
