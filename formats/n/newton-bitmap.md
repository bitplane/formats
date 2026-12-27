---
id: newton-bitmap
name: "Newton bitmap"
also_known_as: ["Newton bitmap frame", "'bits object", "Newton pix family", "iconPro"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Newton OS"]
developers: ["Apple"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Newton bitmap

The black-and-white picture of Apple's Newton handhelds. It isn't a file: it is a frame in the Newton's object store or in a program package, with the pixels in a binary object of the class `'bits`.

## How to recognise it

A frame with the slots `bounds` and `bits`, and often `mask`. The object in `bits` has the class `'bits` and begins with a header of 16 bytes.

## Versions and variants

Apple's text describes pictures of one bit per pixel only. Pictures with more bits per pixel, as a part of a program or in ROM, are built differently, and the text warns against reading them this way.

Newton OS 2.1 brought grey pictures. A **pix family** is a frame that holds the same picture at one or more depths, and the system shows the one that suits the screen. If it also holds a picture of one bit per pixel, versions 1.x and 2.0 can use it too. The Newton Toolkit makes it from `PICT` resources of 1, 2, 4 or 8 bits per pixel, all of the same size, with an optional mask of one bit per pixel. Pictures that a program makes on the device with `MakeBitmap` can have 1, 2 or 4 bits per pixel.

An icon for the Extras Drawer is a pair of pix families, one normal and one highlighted, in the slot `iconPro` of a program part; the slot `icon` beside it keeps the black-and-white icon for older systems. The guide limits the icon to less than 27x30 pixels and its mask to 29x32.

## What opens it

| Program | What it does |
|---|---|
| Newton OS (closed) | shows them |
| Newton Toolkit (Macintosh and Windows, closed) | makes them for programs |

No program outside the Newton that reads these objects was found.

## Documentation

- [Newton Bitmap Formats, a developer question and answer](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/newtbitm.htm): Apple's description of the two forms, dated May 1996, kept at the UNNA archive. The same text is in the archive's longer list on [drawing and graphics](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/drawinga.htm).
- [Newton 2.1 OS programmer's guide, addendum](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersGuideOS2.1Addenum.pdf), Apple's preliminary draft of April 1997: chapter 6 and appendix A describe pix families and icons, and the functions that make them. It doesn't give the slots inside a pix family or the bytes of its pictures.

## Samples

None recorded yet.

## Original software

- [Newton Toolkit](https://web.mit.edu/unna/apple/development/NTK/), Apple's development system, for the Macintosh and for Windows, kept at the UNNA archive
- [Example programs](https://web.mit.edu/unna/apple/development/Examples/) by Apple
- [Newton toolkit user's guide](https://archive.org/details/bwb_S0-EKR-823) (1997), at the Internet Archive

None of them was opened for this page.

## Related formats

- [PICT](../p/pict.md), the picture format of the Macintosh, from which the picture editors of the Newton Toolkit take their images.

## Technical specification

**Frame.** `bounds` is a rectangle frame (left, top, right, bottom), `bits` is the binary object with the picture, and `mask` is an optional second binary object of the same form.

**Pictures made on the desktop** (by the picture editors of the Newton Toolkit, or its function `GetPICTAsBits`). The `'bits` object:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | To be ignored |
| 4 | 2 | Bytes per row, always a multiple of 4 |
| 6 | 2 | To be ignored |
| 8 | 2 | Top |
| 10 | 2 | Left |
| 12 | 2 | Bottom |
| 14 | 2 | Right |
| 16 | | Pixels, one bit each; 1 means that the pixel is on |

The rectangle has to agree with the frame's `bounds`. The text doesn't state the byte order.

**Pictures made on the Newton** with `MakeBitmap`. The place of the pixels isn't fixed; a program asks `GetShapeInfo` for it. That gives the object with the bits, the offset of the first row in it, the bytes per row and the rectangle. Rows are padded to 32 bits, so a picture 33 pixels wide has 8 bytes per row. The highest bit of a byte is the leftmost pixel. This holds only for pictures of one bit per pixel that the program made itself.

**Grey pictures (Newton OS 2.1).** The 16 grey values run from 0, white, to 15, black. With `MakeBitmap` the bytes per row are the width plus 31, rounded down to a multiple of 32, divided by 8, unless the program asks for more; the value has to be a multiple of 32 bits. The guide gives that formula without the depth. The slots of a pix family and of `iconPro` aren't written down in it.

## Open questions and notes

- One web search and two searches of public code found no other description.

## Sources

- [Newton Bitmap Formats, a developer question and answer](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/newtbitm.htm)
- [drawing and graphics](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/drawinga.htm)
- [Newton 2.1 OS programmer's guide, addendum](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersGuideOS2.1Addenum.pdf)
