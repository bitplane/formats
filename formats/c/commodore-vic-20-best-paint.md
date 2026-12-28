---
id: commodore-vic-20-best-paint
name: "Commodore VIC-20 Best Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["bp"]
mime_types: []
platforms: ["VIC-20"]
developers: []
first_released: "~2016"
date_basis: "estimate, with a sourced limit of <=2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bestPaint"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# Commodore VIC-20 Best Paint

Pictures of 160 × 192 pixels from Best Paint, a drawing program for the Commodore VIC-20.

## How to recognise it

There is no signature. The files are 4,083 bytes long and start `00 11`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 4,083 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md>

## Samples

- [dexvert samples: bestPaint](https://sembiance.com/fileFormatSamples/image/bestPaint/)

## Original software

No copy was found. The items of the Internet Archive were searched by title. The forum Denial refuses automated readers and was not searched.

## Related formats

- [MINIPAINT](../c/commodore-vic-20-minipaint.md) and [Picasso](../c/commodore-vic-20-picasso.md): other picture formats for the VIC-20

## Technical specification

From RECOIL's source. After 2 bytes for the load address come the pixels, one bit each, kept in columns of 8 pixels. The colours start at 3,842, one for each square of 8 × 16 pixels. The last byte has the background colour in its upper half.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 6.2.0, 12 July 2022)
- [recoil: `recoil.fu` line 10329](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10329)
