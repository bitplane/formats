---
id: ivue
name: "IVUE (Live Picture)"
also_known_as: ["IVUE/C", "Live Picture image view"]
kinds: ["raster"]
extensions: ["ivue", "ivu"]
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
opened_by: "original software"
status: researched
needs: ["date", "samples", "second reader", "MIME type"]
---

# IVUE (Live Picture)

The picture format of Live Picture, a Macintosh program from the 1990s for editing very large photos. The file holds the photo in small tiles, together with smaller and smaller copies of it, so that any view can be shown quickly. [FlashPix](../f/flashpix.md) was developed from it.

## How to recognise it

Ending `.ivue`, or `.ivu` in the guide of MGI PhotoSuite. Mac file type `IVUE`. The first bytes are not known.

## Versions and variants

In plain IVUE the tiles are not packed. In IVUE/C each tile is packed by itself, for example as JPEG.

## What opens it

| Program | What it does |
|---|---|
| Live Picture (Classic Mac OS, closed) | the program itself |
| Adobe Photoshop 3.0 to 7.0 | supported it, says [Wikipedia](https://en.wikipedia.org/wiki/IVUE) |
| FASTedit/IVUE by Total Integration, a plug-in for Photoshop | named by [MacWEEK](https://archive.org/details/mac-week-v-10-n-8) |

No program for current systems was found.

## Documentation

- [US patent 5790708](https://patents.google.com/patent/US5790708A/en), Bruno Delean: explains how the tiles and copies are arranged, without a table of bytes
- [Wikipedia: IVUE](https://en.wikipedia.org/wiki/IVUE)
- [Live Picture tutorial](https://archive.org/details/LivePictureTutorial) (1994), a scan
- [MacWEEK, volume 10, number 8](https://archive.org/details/mac-week-v-10-n-8) (1996): a scan is first saved as IVUE, and the changes are kept apart from it as FITS
- [Plug-in Power](https://archive.org/details/pluginpowerenerg0000beal) (1996), a book, calls IVUE the internal format of Live Picture
- [MGI PhotoSuite User Guide](https://archive.org/details/Macintosh_Garden_Manuals_2024_U_V), in the file `USERGUIDE`: lists IVUE with the ending IVU and calls it equivalent to FlashPix

## Samples

None recorded yet.

## Original software

- [Epson Digital Darkroom](https://archive.org/details/epson-digital-darkroom) (1997), a CD with Live Picture for the Macintosh
- [Cover CD of El Mac 7](https://archive.org/details/el_mac_7_spain_dump) (September 1996), with Live Picture 2.0, and [that of number 8](https://archive.org/details/el_mac_8_spain_dump) (October 1996), with 2.5
- [Kai's magic toolbox](https://archive.org/details/kaismagictoolbox00gior) (1996), a book that came with a CD, a demo of Live Picture 2.5 among others

None of them was opened for this page.

## Related formats

- [FlashPix](../f/flashpix.md): the successor
- [LivePix and Live Picture project](../l/livepix-lpi.md): the edits, kept apart from the picture

## Technical specification

From the patent:

- The full picture comes first, cut into rectangles of equal size, 256x256 pixels in the example. The rectangles stand one after the other, each with its rows in order.
- Then comes a copy of half the width and half the height, cut in the same way, then a copy half as large again, and so on, until a copy fits into one rectangle.
- A pixel of a copy is a weighted mean of the pixels around it. The example uses one half of the middle pixel and one eighth of each of its four neighbours.
- Rectangles that stick out over the edge are filled up with zeros.
- All copies together make the file about a third larger.
- In IVUE/C every rectangle is packed by itself, with JPEG or another method. Live Picture had three levels of quality.

The program edited the packed file and used the full one only for the final output. The edits were kept in a file of their own, called [FITS](../l/livepix-lpi.md), which is a list of commands and has nothing to do with the [FITS](../f/flexible-image-transport-system.md) of astronomy.

## Open questions and notes

- The header, the byte order, the order of the colours and the way to find a rectangle are not known. The patent leaves them out.

## Sources

- Date: [US patent 5790708](https://patents.google.com/patent/US5790708A/en)
- [Wikipedia: IVUE](https://en.wikipedia.org/wiki/IVUE)
- [MacWEEK, volume 10, number 8](https://archive.org/details/mac-week-v-10-n-8)
