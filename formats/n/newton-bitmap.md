---
id: newton-bitmap
name: "Newton bitmap"
also_known_as: ["Newton bitmap frame", "'bits object"]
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
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# Newton bitmap

The black-and-white picture of Apple's Newton handhelds. It isn't a file: it is a frame in the Newton's object store or in a program package, with the pixels in a binary object of the class `'bits`.

## How to recognise it

A frame with the slots `bounds` and `bits`, and often `mask`. The object in `bits` has the class `'bits` and begins with a header of 16 bytes.

## Versions and variants

Apple's text describes pictures of one bit per pixel only. Pictures with more bits per pixel, as a part of a program or in ROM, are built differently, and the text warns against reading them this way.

## What opens it

No program outside the Newton that reads these objects was found.

## Documentation

- [Newton Bitmap Formats, a developer question and answer](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/newtbitm.htm): Apple's description of the two forms, dated May 1996, kept at the UNNA archive. The same text is in the archive's longer list on [drawing and graphics](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/drawinga.htm).

## Samples

None recorded yet.

## Original software

None recorded yet.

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

## Open questions and notes

- One web search and two searches of public code found no other description.

## Sources

- [Newton Bitmap Formats, a developer question and answer](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/newtbitm.htm)
- [drawing and graphics](https://web.mit.edu/unna/apple/documentation/developer/QAs-2.x/html/drawinga.htm)
