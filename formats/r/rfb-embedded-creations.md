---
id: rfb-embedded-creations
name: "RFB image (Embedded Creations)"
also_known_as: ["Remote Frame Buffer image"]
kinds: ["raster"]
extensions: ["rfb"]
mime_types: []
platforms: ["microcontrollers"]
developers: ["Louis Beaudoin"]
first_released: "<=2013"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# RFB image (Embedded Creations)

A small format for pictures on microcontrollers with little memory. It is one rectangle of the remote desktop protocol VNC, packed with its Hextile method, saved as a file. The author changed the method so that pixels with fewer than 8 bits also work.

## How to recognise it

There is no signature. A file starts with a VNC rectangle header: the position, mostly 0 and 0, then width and height, then the number of the packing, 5 for Hextile. That gives `00 00 00 00`, four bytes of size and `00 00 00 05`.

## Versions and variants

The number of bits for a pixel is chosen in the source code of the decoder and isn't stored in the file: 8 bits, 16 bits or 1 bit.

## What opens it

| Program | What it does |
|---|---|
| RFBDecoder | the author's decoder in C |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RFB in the MultimediaWiki](https://wiki.multimedia.cx/index.php/RFB): what the format is for.
- [RFBDecoder](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/hextile.c), with [its header file](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/hextile.h) and [an example](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/main.c): the tiles and the pixel sizes.
- [RFBImageTool](https://github.com/embedded-creations/RFBImageTool/blob/df0e1922a40f2050bd528bface9755ecbfa24cd1/imagetool.c): the program that makes the files, with a changed VNC library.

## Samples

- [An example picture as C data](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/image.h), in the decoder's source.

## Original software

None recorded yet.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 4 | x and y, 2 bytes each |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | packing: 5 = Hextile |
| 12 | | tiles |

The numbers of the header have the high byte first. The decoder reads only width and height.

The picture is cut into tiles of 16 × 16 pixels, row by row from the top left. Tiles at the right and lower edge are smaller. Each tile starts with a byte of flags:

| Value | Meaning |
| --- | --- |
| 1 | all pixels of the tile follow, and the other flags don't matter |
| 2 | a background colour follows |
| 4 | a foreground colour follows |
| 8 | a byte with the number of rectangles follows |
| 16 | every rectangle has its own colour |

Colours and the number come in this order. The tile is filled with the background, and the rectangles are drawn on it. A rectangle is its colour (only with flag 16), a byte with x in the high and y in the low 4 bits, and a byte with width minus 1 and height minus 1 in the same way. If a colour isn't given, the one of an earlier tile stays.

With 8-bit pixels the tool uses 2 bits for each colour: red in bits 6 and 7, green in 4 and 5, blue in 2 and 3. With 16 bits it is 5 bits red, 6 green, 5 blue, low byte first. In 1-bit files the pixels of a tile with flag 1 are packed one after another without a new byte for each row, and only the end of the tile is filled up.

## Open questions and notes

- "RFB" is also the name of the VNC protocol itself. Files that record a whole VNC session are something else.
- A search of public code found no reader by another author.

## Sources

- Date: the commits and the example data of the author's repositories, 2013.
- [RFB in the MultimediaWiki](https://wiki.multimedia.cx/index.php/RFB)
- [RFBDecoder](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/hextile.c)
- [its header file](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/hextile.h)
- [an example](https://github.com/embedded-creations/RFBDecoder/blob/df7d007a6a7a6aa122ae67c60e9fdc09224be2c6/main.c)
- [RFBImageTool](https://github.com/embedded-creations/RFBImageTool/blob/df0e1922a40f2050bd528bface9755ecbfa24cd1/imagetool.c)
