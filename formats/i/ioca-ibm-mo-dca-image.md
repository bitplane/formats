---
id: ioca-ibm-mo-dca-image
name: "IOCA / IBM MO:DCA image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["ica", "ioca", "mod", "ioc"]
mime_types: []
platforms: ["OS/2", "Windows"]
developers: ["IBM"]
first_released: "1989"
date_basis: "sourced: IBM announced it on 16 May 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iocaCCITT"]
opened_by: "unproven decoder only"
status: researched
needs: ["samples"]
---

# IOCA / IBM MO:DCA image

IOCA is the picture part of MO:DCA, IBM's document format for large printers and archives. A MO:DCA file can hold text, drawings and such pictures.

## How to recognise it

Extensions `.ica`, `.ioca` and `.mod`. AFP files, of which MO:DCA is a part, have `5A` as the first byte and `D3` at offset 3 (TrID).

Names other tools give it: `IOCA CCITT :ioca:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes, alone or inside MO:DCA; made from a published description, and files that it wrote were checked with XnView |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IOCA Reference, 9th edition](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ioca-reference-09.pdf) (2024): the full specification, free from the AFP Consortium
- [Wikipedia: MO:DCA](https://en.wikipedia.org/wiki/MODCA)
- [MO:DCA Reference, 11th edition](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/modca-reference-10.pdf) (2023): the fields around the picture in a MO:DCA file. It is free from the AFP Consortium
- [The Image Object Content Architecture](https://archive.org/details/bitsavers_ibmIBMSyst903E_1004121) by Y. Hakeda, IBM Systems Journal, volume 29, no. 3, 1990

## Samples

- [dexvert samples: iocaCCITT](https://sembiance.com/fileFormatSamples/image/iocaCCITT/)

## Original software

Two programs for AFP documents, which hold such pictures:

- [IBM Print Services Facility/2 1.10](https://archive.org/details/ibm-print-services-facility-2-v1.10) (1994, OS/2), images of the diskettes; one diskette of fonts is missing
- [AFP Workbench Viewer for Windows 2.08.03.00](https://archive.org/details/afpworkbench) (Ricoh, 2003), a viewer for AFP documents

None of them was opened for this page.

## Related formats

- [IBM Printer Page Segment (PSEG)](../i/ibm-printer-page-segment.md) and [GOCA (IBM MO:DCA graphics object)](../g/goca-ibm-mo-dca-graphics-object.md): other parts of the same system
- [ABIC](../a/abic.md): IBM's own packing for black and white pictures

## Technical specification

This is a summary of the free IOCA Reference. Numbers are big-endian, and codes are in hex.

The picture is a list of fields. Most start with a code of one byte and a length of one byte. The others start with a code of two bytes, the first being `FE`, and a length of two bytes. The length counts only what follows it.

A simple picture has these fields, in this order:

| Code | Field | What is in it |
|---|---|---|
| 70 | Begin Segment | length 0 to 4; a name, if any |
| 91 | Begin Image Content | one byte `FF` |
| 94 | Image Size | unit (0 = 10 inches, 1 = 10 cm, 2 = only a ratio), then horizontal and vertical resolution, width and height, 2 bytes each. 300 dots per inch is 3000 |
| 95 | Image Encoding | packing, order of rows, order of bits (one byte each; the last can be left out) |
| 96 | IDE Size | bits per pixel, one byte. Without this field it is 1 |
| 98 | Band Image | number of bands, then the number of bits in each |
| 9B | IDE Structure | colours, see below |
| FE92 | Image Data | up to 65,535 bytes of the picture. Repeated until all data is there |
| FE9C | Band Image Data | number of the band, two zero bytes, then data. A band without data is all zero |
| 93 | End Image Content | empty |
| 71 | End Segment | empty |

**Packing** (field 95, first byte)

| Value | Packing | Value | Packing |
|---|---|---|---|
| 01 | IBM MMR, a variant of Group 3 | 0E | TIFF LZW with differences |
| 03 | none; also when field 95 is missing | 20 | one colour, for tiles only |
| 06 | RL4, runs in units of 4 bits | 80 | Group 3, one direction |
| 08 | [ABIC](../a/abic.md) | 81 | Group 3, two directions |
| 09 | TIFF packing 2 | 82 | Group 4 |
| 0A | ABIC for several bits per pixel | 83 | JPEG |
| 0B | early JPEG of OS/2 Image Support | 84 | [JBIG2](../j/jbig2.md) |
| 0C | PackBits | FE | described in field 9F |
| 0D | TIFF LZW | | |

**Rows** (second byte). With 1 and 4 the rows go from top to bottom; 1 fills each row up to full bytes, 4 doesn't. With 3 they go from bottom to top, filled up to 32 bits.

**Bits** (third byte). 0 means that the highest bit comes first, 1 the lowest.

**Colours** (field 9B). The first byte has two flags: bit 7 (the highest) turns light and dark around, and bit 6 says that the values are in Gray code. Next come the colour model (1 RGB, 2 YCrCb, 4 CMYK, 12 YCbCr, 82 to 8F for 2 to 15 separate inks), three zero bytes, and the number of bits of each colour. Without the field the picture is black and white or grey. With 1 bit per pixel, 1 is always the printed dot and 0 the paper. In greys, 0 is black.

**Tiles.** Large pictures can be cut into tiles. A table (`FEBB`) then follows Begin Image Content. Each tile stands between `8C` and `8D`, with its position (`B5`) and size (`B6`) in 4-byte numbers, and has packing, colours and data of its own. A ninth byte in the size field can say that the tile has half the resolution.

**Inside MO:DCA.** The whole list is cut into pieces at any place, and each piece is the data of a structured field with the code `D3EEFB`. The field `D3A6FB` before it gives the size and resolution of the area that the picture is drawn on.

## Open questions and notes

None recorded yet.

## Sources

- Date: [The Image Object Content Architecture](https://archive.org/details/bitsavers_ibmIBMSyst903E_1004121) by Y. Hakeda, IBM Systems Journal, volume 29, no. 3, 1990
- [IOCA Reference, 9th edition](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ioca-reference-09.pdf)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Ioca`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Ioca)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 199
- [Wikipedia: MODCA](https://en.wikipedia.org/wiki/MODCA)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IBM Advanced Function Presentation / Printing format)
