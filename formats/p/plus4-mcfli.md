---
id: plus4-mcfli
name: "Plus/4 MCFLI picture"
also_known_as: ["Multicolor FLI"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore Plus/4", "Commodore 16"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# Plus/4 MCFLI picture

A multicolour picture for the Commodore Plus/4 that gets more colours out of the machine by changing the colour tables while the screen is drawn ("FLI"). It has 160 by 200 wide pixels. Each block of 8 lines has four sets of colours, one for every two lines, and the two background colours can change on every line.

## How to recognise it

The first two bytes are the load address, `00 20`, and the file has 16,706 bytes. There is no signature.

## Versions and variants

None recorded yet.

## What opens it

No program that reads these files was found.

## Documentation

- [Plus/4 World encyclopedia: Image File Formats](https://plus4world.powweb.com/plus4encyclopedia/500289): the parts of this and other picture files, with their offsets

## Samples

None recorded yet.

## Original software

- [DFliConv](https://plus4world.powweb.com/tools/DFliConv) 0.9 by bubis (2003), a converter in Java. Its mode `mcfli` turns BMP, JPEG and GIF pictures into pictures of 160 by 200 points. It writes a Plus/4 program that shows the picture, a PixelShop file, or colours, bitmap and raster data in three separate files. A single file like the one described here is not among them
- [Tools for the Plus/4, crossplatform graphics](https://plus4world.powweb.com/tools/Crossplatform_Graphics/all): a list with other FLI converters

None of them was opened for this page.

## Related formats

- [P4I](../p/p4i.md): pictures of the same computer without the change of colours

## Technical specification

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | load address, 2000 hex, low byte first |
| 2 | 1,000 | brightness table 0 |
| 1026 | 1,000 | colour table 0 |
| 2050, 3074 | 1,000 each | brightness and colour table 1 |
| 4098, 5122 | 1,000 each | brightness and colour table 2 |
| 6146, 7170 | 1,000 each | brightness and colour table 3 |
| 8194 | 8,000 | the picture |
| 16194 | 456 | background colours |
| 16650 | 56 | not used |

24 unused bytes follow each table.

A table has one byte for each block of 8 by 8 points. The brightness table has pen 0 in the high half and pen 1 in the low half; the colour table has them the other way round. The background colours are pairs, one pair for each line: first the value for the register `FF15` (background pen 0), then the one for `FF16` (background pen 3).

## Open questions and notes

- The source doesn't say which bits of the picture stand for which pen, nor which table belongs to which lines; a set covers 8 by 2 points.
- In a [forum thread of December 2024](https://plus4world.powweb.com/forum/51239) the writer of the encyclopedia article says that he first made up a layout of his own and then took the one that DFliConv's pictures use in memory. Others there point out that many layouts are possible. So files with other layouts may exist.

## Sources

- Date: no source
- [DFliConv](https://plus4world.powweb.com/tools/DFliConv)
- [Forum thread on Plus/4 World](https://plus4world.powweb.com/forum/51239)
- [Plus/4 World encyclopedia: Image File Formats](https://plus4world.powweb.com/plus4encyclopedia/500289)
