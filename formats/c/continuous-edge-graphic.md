---
id: continuous-edge-graphic
name: "Continuous Edge Graphic (CEG)"
also_known_as: ["CEG"]
kinds: ["raster"]
extensions: ["ceg"]
mime_types: []
platforms: ["DOS"]
developers: ["Edsun Laboratories"]
first_released: "<=1992"
date_basis: "sourced limit: the help of Tempra Show"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["continuousEdge"]
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# Continuous Edge Graphic (CEG)

Pictures for the graphics chip called Continuous Edge Graphics (CEG) by Edsun Laboratories. The chip takes some pixel values as orders to mix the colours beside them. So edges look smooth, and a picture shows many more than 256 colours.

## How to recognise it

The files have `Edsun CEG` at offset 2. The three samples that were opened start with 01 00 before it.

## Versions and variants

The chip has several modes. The help of Tempra Show gives them these numbers:

| Number | Mode |
|---|---|
| 5, 6 | Basic 8 |
| 9, 10, 11 | Advanced 4 |
| 13, 14, 15 | Advanced 8 |

Modes with an 8 are for screens with 256 colours, modes with a 4 for 16 colours. In 6, 10 and 14 pixels are repeated. In 11 and 15 the picture can change the palette on its way ("EDP").

## What opens it

| Program | What it does |
|---|---|
| Tempra Show (DOS, closed) | shows the picture on a card with the chip, by its own help |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |

This comes from the source, the documentation or the format list of each tool. No files have been opened to test it.

## Documentation

- Michael Abrash, ["The Virtues of Inexpensive Approximation"](https://jacobfilipp.com/DrDobbs/articles/DDJ/1991/9104/9104l/9104l.htm), Dr. Dobb's Journal, April 1991: how the chip reads the pixels
- Description: <https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md>
- "CEG Level 3 Specification" by Edsun: named in the article, not found

## Samples

- [dexvert samples: continuousEdge](https://sembiance.com/fileFormatSamples/image/continuousEdge/)

## Original software

- [Tempra Media](https://archive.org/details/tempra-media) (1993) at the Internet Archive: a CD with Tempra Show
- [Tempra 1.4](https://winworldpc.com/product/tempra) by Mathematica, Inc. (1990) at WinWorld, from the same series of programs. It isn't known whether this version can use CEG

The programs were not run, and no `.ceg` file was found on the CD.
- [Tempra Pro 3](https://archive.org/details/temppro-1), [Tempra Special Edition](https://archive.org/details/tempra-se) (1992), [Tempra Access](https://archive.org/details/tempra-access) (1992) and [Tempra Vision](https://archive.org/details/tempra-vision) (1993), from the same maker. No `.ceg` is in the lists of files

## Related formats

- [Tempra window](../t/tempra-window-picture.md) and [Tempra font](../t/tempra-font.md): other files of Tempra Show

## Technical specification

The only description is by an AI-written decoder in [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/continuousEdge/continuousEdge.txt), so it may be wrong. By its account the header has 1,000 bytes, with the width at 0x67, the height at 0x69 and 256 colours at 0xC9. The pixels follow, one byte each. Some values are not colours but orders to mix two neighbours or to change the palette.

Three of the samples above, `teapot.ceg`, `COLORS.CEG` and `TRAIN.CEG`, were measured for this page. Width and height stand at these two places, with 2 bytes each and the low byte first. The size of each file is exactly 1,000 + width × height. The byte at 0x66 is 15 in all three, which could be the number of the mode.

**Pixels.** By the article, a pixel in the mode Advanced 8 means:

| Value | Meaning |
|---|---|
| 0 to 190 | a colour |
| 191 | change of the palette. The next four values are red, green, blue and the number of the colour |
| 192 to 223 | a mix of the colour on the left and the colour on the right, in 31 steps. 192 is all of one, 223 all of the other |
| 224 to 255 | a colour |

## Open questions and notes

- No description by the maker was found.
- That the byte at 0x66 is the mode is a guess. It fits the numbers in the help of Tempra Show

## Sources

- Date: [Tempra Media](https://archive.org/details/tempra-media), whose help `TSHOW.HLP` is of February 1992. Two of the samples carry the words "Copyright 1990", which may be about the chip
- [Tempra 1.4](https://winworldpc.com/product/tempra) at WinWorld
- [Michael Abrash in Dr. Dobb's Journal, April 1991](https://jacobfilipp.com/DrDobbs/articles/DDJ/1991/9104/9104l/9104l.htm)
- [dexvert samples: continuousEdge](https://sembiance.com/fileFormatSamples/image/continuousEdge/): three files
- [dexvert: `src/format/image/continuousEdge.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/continuousEdge.js)
- [dexvert: `bin/vibe2png/continuousEdge/continuousEdge.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/continuousEdge/continuousEdge.txt)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
