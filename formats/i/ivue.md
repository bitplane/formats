---
id: ivue
name: "IVUE (Live Picture)"
also_known_as: ["IVUE/C", "Live Picture image view"]
kinds: ["raster image"]
extensions: ["ivue"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Live Picture"]
first_released: "<=1994"
date_basis: "sourced limit: filing date of the patent"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "second reader", "mime type"]
---

# IVUE (Live Picture)

The picture format of Live Picture, a Macintosh program from the 1990s for editing very large photos. The file holds the photo in small tiles, together with smaller and smaller copies of it, so that any view can be shown quickly. [FlashPix](../f/flashpix.md) was developed from it.

## How to recognise it

Ending `.ivue`, Mac file type `IVUE`. The first bytes are not known.

## Versions and variants

In plain IVUE the tiles are not packed. In IVUE/C each tile is packed by itself, for example as JPEG.

## What opens it

No program for current systems was found.
Adobe Photoshop 3.0 to 7.0 | supported it, says Wikipedia

## Documentation

- [US patent 5790708](https://patents.google.com/patent/US5790708A/en), Bruno Delean: explains how the tiles and copies are arranged, without a table of bytes
- [Wikipedia: IVUE](https://en.wikipedia.org/wiki/IVUE)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FlashPix](../f/flashpix.md): the successor

## Technical specification

From the patent:

- The full picture comes first, cut into rectangles of equal size, 256x256 pixels in the example. The rectangles stand one after the other, each with its rows in order.
- Then comes a copy of half the width and half the height, cut in the same way, then a copy half as large again, and so on, until a copy fits into one rectangle.
- A pixel of a copy is a weighted mean of the pixels around it. The example uses one half of the middle pixel and one eighth of each of its four neighbours.
- Rectangles that stick out over the edge are filled up with zeros.
- All copies together make the file about a third larger.
- In IVUE/C every rectangle is packed by itself, with JPEG or another method. Live Picture had three levels of quality.

The program edited the packed file and used the full one only for the final output. The edits were kept in a file of their own, called FITS, which is a list of commands and has nothing to do with the [FITS](../f/flexible-image-transport-system.md) of astronomy.

## Open questions and notes

- The header, the byte order, the order of the colours and the way to find a rectangle are not known. The patent leaves them out.

## Sources

- Date: [US patent 5790708](https://patents.google.com/patent/US5790708A/en)
- [Wikipedia: IVUE](https://en.wikipedia.org/wiki/IVUE)
