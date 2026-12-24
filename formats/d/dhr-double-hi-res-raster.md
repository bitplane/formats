---
id: dhr-double-hi-res-raster
name: "DHR (Double Hi-Res Raster)"
also_known_as: ["DHM", "Bmp2DHR sprite", "DHGR image fragment"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dhr", "dhm"]
mime_types: []
platforms: ["Apple II"]
developers: ["Bill Buckels"]
first_released: "<=2014"
date_basis: "sourced limit: the date of the oldest description"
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

# DHR (Double Hi-Res Raster)

A picture or a part of one for the double hi-res mode of the Apple II. Bill Buckels' XPACK wrote whole screens in it; his later converter Bmp2DHR writes sprites of any size and black and white masks for them.

## How to recognise it

The file begins with the three letters `DHR`, or `DHM` for a mask. The file is as long as the width byte times the height byte, plus 5. A DOS 3.3 file can have 4 more bytes in front.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| DHR | A picture or sprite. XPACK only wrote whole screens of 15,365 bytes | Buckels' description |
| DHM | A mask: black where the sprite has the background colour, white elsewhere | Buckels' description, b2d's source |

## What opens it

| Program | What it does |
|---|---|
| Bmp2DHR, b2d | writes both kinds; the b2d repository keeps the program up to date |
| dhishow | slide show for the Apple II by the same author; shows DHR files, by his description |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image fragments and masks](http://www.appleoldies.ca/bmp2dhr/sprites/): Bill Buckels, 2014: the layout, a C program for the Apple II that shows a file, and how the masks are used
- [b2d's writer](https://github.com/digarok/b2d/blob/9ec1b36958009d4ddd939b7a41c93397b9da0df5/src/b2d.c): `savesprite`; the description is repeated in a comment near the start

## Samples

None recorded yet.

## Original software

- [Bmp2DHR](http://www.appleoldies.ca/bmp2dhr/): the author's page

## Related formats

- [Apple II double hi-res screen dump](../a/apple-ii-double-hi-res-screen-dump.md): the whole screen, with the rows in the order of the memory
- [RAG (Apple II hi-res image fragment)](../r/rag-apple-ii-hi-res-fragment.md): the same idea for the older hi-res mode

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 3 | `DHR` or `DHM` |
| 3 | 1 | width in bytes, a multiple of 4, at most 80; 4 bytes are 7 colour pixels |
| 4 | 1 | height in rows, at most 192 |
| 5 | width × height | the rows, not packed |

The rows go from top to bottom, without the jumps of the screen memory. Each row has two halves of the same length: first the bytes for the computer's extra (auxiliary) memory, then those for its main memory. On the screen the bytes of the two halves alternate, beginning with the extra memory. Bits and colours are those of a [double hi-res screen](../a/apple-ii-double-hi-res-screen-dump.md).

The writer makes the picture wider until its width is a multiple of 7 pixels, and fills the added part with a background colour that can be chosen. The number of that colour isn't stored in the file.

If the program is told to write for DOS 3.3, two numbers of 2 bytes, low byte first, come before the letters: the load address (hexadecimal 2000) and the length of the rest.

## Open questions and notes

The b2d repository is the old program, looked after by other people since 2020. Of its 24 commits, 6 are marked as written with Claude; the layout above is also in the author's own text of 2014.

## Sources

- Date (a limit): [Buckels' description](http://www.appleoldies.ca/bmp2dhr/sprites/)
- [b2d's writer](https://github.com/digarok/b2d/blob/9ec1b36958009d4ddd939b7a41c93397b9da0df5/src/b2d.c)
