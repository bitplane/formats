---
id: kodak-xl7700-icc
name: "Kodak XL7700 printer image (ICC)"
also_known_as: ["KODAK_CC", "Kodak ICC", "Kodak YCC (wrong name)"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Kodak"]
first_released: "<=1990"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Kodak XL7700 printer image (ICC)

The picture file for the Kodak XL7700, a colour printer. All that is known of it comes from a converter of 1990 from the Lawrence Berkeley Laboratory, which writes such files from its own HIPS pictures. The mail that spread the program calls the format "Kodak YCC", but it holds plain red, green and blue and isn't the Photo CD colour system of that name.

## How to recognise it

The first 32-bit number is 5,965,600 (`5B 07 20` as three bytes), the second is 60. The byte order isn't stated: the program writes the numbers in the order of its own computer.

## Versions and variants

Pictures with one plane (grey) and with three (red, green, blue). The converter writes only the first kind.

## What opens it

| Program | What it does |
|---|---|
| hipstoicc | writes grey files with one plane from HIPS pictures; the C source is in the linked text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KODAK_CC.FRM](http://cd.textfiles.com/graphics16000/FORMATS/KODAK_CC/KODAK_CC.FRM): mail of 10 April 1991 with the source of `hipstoicc` by Nancy Johnston, dated 24 August 1990.
- [YCC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FKODAKYCC%2FYCC.TXT): layout of the headers, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [YCC_COD.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FKODAKYCC%2FYCC_COD.TXT): source of a converter from HIPS, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [Kodak XL7700 brochure](https://archive.org/details/kodak-xl-7700-brochure), 1991: about the printer

## Samples

None recorded yet.

## Original software

The converter `hipstoicc` is in the texts linked above, as source code. No program by Kodak for this printer was found: archive.org was searched, and Kodak's own site was not looked at.

## Related formats

- [HIPS](../h/hips.md), the format the converter reads.

## Technical specification

The file starts with two headers of 32-bit numbers. Offsets are in bytes.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 5,965,600 |
| 4 | 4 | Length of the first header, 60, counted from this number on |
| 8 | 8 | Versions of hardware and software |
| 16 | 8 | Date and time of making |
| 24 | 8 | Date and time of the last change |
| 32 | 32 | Name of the user |
| 64 | 4 | Length of the picture header, 80, counted from this number on |
| 68 | 4 | Length of picture header and pixels together |
| 72 | 16 | Name of the picture |
| 88 | 4 | File type, 7 |
| 100 | 4 | Pixels per row |
| 104 | 4 | Rows |
| 108 | 12 | Not known; the program notes that the last 4 bytes are 1 for a grey scale |
| 120 | 4 | Planes, 1 or 3 |
| 144 | | Pixels |

The pixels are bytes, one whole plane after the other: red, green, blue. White is 255. Each row is filled with 255 up to a multiple of 8 pixels.

## Open questions and notes

- The converter writes the width without the filling into the header, although the stored rows are longer.
- One code search for the number 5965600 found no other reader.

## Sources

- [KODAK_CC.FRM](http://cd.textfiles.com/graphics16000/FORMATS/KODAK_CC/KODAK_CC.FRM)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
