---
id: arvis-hip-lop
name: "ArVis HIP and LOP sprites"
also_known_as: ["ArVis 15-bit picture"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Video Electronics Ltd", "ArVis Multimedia"]
first_released: "<=1989"
date_basis: "sourced limit: a review of ChangeFSI in October 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ArVis HIP and LOP sprites

A picture with 15 bits per pixel that is split over two ordinary RISC OS [sprites](../a/acorn-sprite.md) by the software of ArVis Multimedia. ArVis was the name of a line of video boards for the Archimedes by Video Electronics Ltd, on sale by 1990; one of them had a screen of 640 × 256 pixels of its own and made sprites from video. One sprite lies in a folder `HIP`, the other under the same name in a folder `LOP`.

## How to recognise it

Both files have the file type of sprites, &FF9. Only the folder names show that they belong together.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | joins the two sprites into one picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the folders, the size and the number of bits
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): which bits are in which sprite

## Samples

None recorded yet.

## Original software

- [ArVis Utilities](https://chrisacorns.computinghistory.org.uk/Software/VEL_ArVisUtilities.zip), Video Electronics Ltd, in [Chris's Acorns' list of software](https://chrisacorns.computinghistory.org.uk/Software.html)

None of the programs was opened for this page.

## Related formats

- [Acorn Sprite](../a/acorn-sprite.md)

## Technical specification

Each of the two files is a sprite file with 256 colours. The picture has 640 × 256 pixels, and a pixel is drawn half as wide as it is high. Red, green and blue have 5 bits each. The two bytes for one pixel, one from each sprite, together hold these 15 bits; the sixteenth has no use. The data is not packed.

Where the bits lie, by ChangeFSI's source code:

| Colour | From the `HIP` byte | From the `LOP` byte |
|---|---|---|
| red | bits 2 and 4 are the two highest | bits 0–2 are the three lowest |
| green | bits 0, 1, 5 and 6 are the four highest | bit 6 is the lowest |
| blue | bits 3 and 7 are the two highest | bits 3–5 are the three lowest |

In each cell the lowest bit of the byte is also the lowest of the colour. Bit 7 of the `LOP` byte has no use.

## Open questions and notes

- Which board and which program made the two folders isn't said in ChangeFSI's document. The price list names the program OSCAR, which edits and saves digitised pictures.

## Sources

- Date: [RISC User, October 1989](https://archive.org/details/eu_RiscUser_1989-10_OCR), whose review of ChangeFSI names "the Video Electronics ArVis format"
- [ArVis price list](https://chrisacorns.computinghistory.org.uk/docs/VEL/VEL_ArVisPrices_Apr90.pdf), Video Electronics Ltd, April 1990: the boards, their screen size and their program
- [ArVis product range](https://chrisacorns.computinghistory.org.uk/docs/VEL/VEL_ArVisProductRange.pdf)
- [Chris's Acorns: ArVis video expansion](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/VEL_ARDG2VideoExp.html)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
