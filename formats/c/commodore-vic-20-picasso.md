---
id: commodore-vic-20-picasso
name: "Commodore VIC-20 Picasso"
also_known_as: []
kinds: ["raster"]
extensions: ["pic0", "pic1"]
mime_types: []
platforms: ["VIC-20"]
developers: []
first_released: "~1983"
date_basis: "estimate, with a sourced limit of <=2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Commodore VIC-20 Picasso

Pictures from Picasso, a drawing program for the Commodore VIC-20. They have 88 × 176 pixels that are twice as wide as high. A picture is kept in two files.

## How to recognise it

There is no signature. The first file is 3,890 bytes long and starts `00 0D`; the second has 244 bytes.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: needs both files, .pic0 and .pic1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://recoil.sourceforge.net/formats.html>

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title.

## Related formats

- [Best Paint](../c/commodore-vic-20-best-paint.md) and [MINIPAINT](../c/commodore-vic-20-minipaint.md): other picture formats for the VIC-20

## Technical specification

From RECOIL's source. The first file has the pixels from byte 2 on, 2 bits each, and the three shared colours at 3,888 and 3,889. The second file has the fourth colour of each square, from byte 2 on. The extensions `.pic0` and `.pic1` were made up by RECOIL.

## Open questions and notes

None recorded yet.

## Sources

- Date: [RECOIL news](https://recoil.sourceforge.net/news.html) (read since version 6.2.0, 12 July 2022)
- [recoil: `recoil.fu` line 10351](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10351)
