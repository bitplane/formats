---
id: hyperlink-iii-picture
name: "HyperLink III picture"
also_known_as: ["iii. picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: ["Cameron Kaiser"]
first_released: "<=1999"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# HyperLink III picture

The picture format of HyperLink, a hypertext system for the Commodore 64 by Cameron Kaiser. Its pages can be read offline, and this is how they carry pictures of full width and any height up to 255 rows of cells.

## How to recognise it

The file name begins with `iii.`. There is no load address. The second byte is 0 for a plain picture, and `49` for a packed one.

A plain picture is 2 bytes plus 360 bytes for each row of cells.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads the first 25 rows of cells |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: HyperLink III loader](https://www.godot64.de/german/l_i3.htm): the layout (in German)
- [GoDot: l_HyperLinkIII.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_HyperLinkIII.a): the loader's source

## Samples

None recorded yet.

## Original software

- [HyperLink 2.5e](http://www.zimmers.net/anonftp/pub/cbm/c64/comm/), `hyperlink25e.d64.gz` (59,207 bytes) in the Commodore archive of zimmers.net; described there as "HyperLink internet tool for C64"

It was not opened for this page.

## Related formats

- [Hires-Bitmap](../h/hires-bitmap.md): plain bitmaps in the same resolution

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | height in rows of cells, 1 to 255 |
| 1 | 1 | 0 not packed, 73 (`49`) packed |
| 2 | 360 each | the rows |

Each row has 40 bytes of video RAM and then 320 bytes of bitmap. A picture is always 320 pixels wide, and a row is eight pixels high. The 320 bytes are 40 cells from left to right, with eight bytes each from top to bottom. The highest bit is the left pixel. A set bit takes the colour in the high half of the cell's video RAM byte, a clear bit the one in the low half. The numbers are the 16 fixed colours of the computer.

GoDot's page says that no packed pictures are around and that the method isn't known. Its loader does have code for them: if bit 6 of the second byte is set, `FE` is followed by a value and a count, and the value is repeated that many times. Nothing shows that this was ever tested with a real file.

## Open questions and notes

- The date limit is a version of GoDot's loader from September 1999. The loader's first version has no date.

## Sources

- [GoDot: HyperLink III loader](https://www.godot64.de/german/l_i3.htm)
- [GoDot: l_HyperLinkIII.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_HyperLinkIII.a)
