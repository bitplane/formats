---
id: poly-raster
name: "Poly-Raster image"
also_known_as: ["PRI", "Poly-Raster Image"]
kinds: ["raster", "animation"]
extensions: ["pri"]
mime_types: []
platforms: ["Windows", "Linux", "microcontrollers"]
developers: ["CompuPhase"]
first_released: "<=2019"
date_basis: "sourced limit: version 1.0 of the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Poly-Raster image

A small format for pictures on microcontrollers and receipt printers, by CompuPhase. The converter arranges the pixels just as the display or printer wants them, by rows or by columns, so that the device only has to copy them. Several pictures can lie one after another, and they can form an animation.

## How to recognise it

There is no file header. The first picture begins at byte 0, and its bytes 4 and 5 are `02 A2`.

## Versions and variants

Version 1.0 of the description is dated May 2019. The page offers version 0.4 of the programs, of April 2020.

## What opens it

| Program | What it does |
|---|---|
| [CompuPhase's converter, viewer and loader](https://www.compuphase.com/graphic/polyraster.htm) | the maker's own programs; the page offers the source of the command-line converter and of a loader for microcontrollers, and a viewer for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Poly-Raster image format](https://www.compuphase.com/graphic/polyraster.htm): the full description, by the maker.

## Samples

None recorded yet.

## Original software

- [Converter and viewer](https://www.compuphase.com/graphic/polyraster.htm), from the maker. The converter reads PBM, PGM, PPM and BMP pictures.
- Version 0.4 (3 April 2020): [programs](https://www.compuphase.com/software/polyraster-0.4.exe), [source of the converter](https://www.compuphase.com/software/mkpri_source.zip), loaders [for any system](https://www.compuphase.com/software/pri_loaders_portable.zip) and [for Windows](https://www.compuphase.com/software/pri_loaders_windows.zip)

None of them was opened for this page.

## Related formats

- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md), the simplest of the formats from which the converter reads.

## Technical specification

All numbers are low byte first. A file is a row of pictures. Each has a header of 12 bytes:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | Size of this picture with its header; 0 ends the file |
| 4 | 2 | A202h |
| 6 | 1 | Layout, see below |
| 7 | 1 | Bits per pixel; with planes, the number of planes |
| 8 | 2 | Width in pixels |
| 10 | 2 | Height in pixels |

| Layout bit | Meaning when set |
| --- | --- |
| 0 | Column order: the bytes go down each column, then on to the next column; the bits of a byte lie below each other |
| 1 | Banded: the pixels in a byte lie the other way from the bytes. With rows, a row of bytes is 8 pixels high and each byte is 8 pixels below each other |
| 2 | Pixels in reverse order: bit 0 of a byte is the first pixel instead of bit 7. For colour, blue, green, red instead of red, green, blue |
| 3 | Planes |
| 4 | Upside down |
| 5 | An extended header follows (see the notes) |
| 6 | A colour map is present |
| 7 | Loop frame of an animation |

The page gives examples: a BMP picture has the layout 10h, a printer with the command ESC * has 02h, and displays with the KS0108 or SSD1305 chip have 06h.

**Order of the parts.** Header, extended header, colour map, pixels.

**Extended header**, 6 bytes: time until the next picture in milliseconds (2), column (2) and row (2) at which this picture is drawn.

**Colour map**: 3 bytes for each colour, red, green and blue, for 2, 4, 16 or 256 colours.

**Pixels.** Each row is padded to a full byte. With planes, the first row of plane 0 comes first, then the same row of plane 1, and so on; the second row follows after the last plane. With column order the same holds for columns.

**Packing.** The pixels are always packed; the header and the colour map never are. The reader copies each byte. When a byte is equal to the one before it, the next byte is a count: so many more copies of the value follow, from 0 to 255. Before the first byte the value "before" is 0, so a stream that begins with 0 has a count at once. After a count the value stays the same, so if that byte comes once more it again has a count behind it. A run can go on from one row to the next.

**Animation.** The first picture is complete. The later ones hold only a changed rectangle. A last picture with bit 7 of the layout set leads back to the second picture.

## Open questions and notes

- The page contradicts itself about the extended header: its table names bit 5, its section on animation bit 6. Bit 6 is also the colour map, so bit 5 is probably right.
- Searches of the web and of public code found no other reader.

## Sources

- Date: [Poly-Raster image format](https://www.compuphase.com/graphic/polyraster.htm), May 2019
- [Poly-Raster image format](https://www.compuphase.com/graphic/polyraster.htm)
