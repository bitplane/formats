---
id: unirast
name: "Unirast"
also_known_as: ["Apple Raster", "URF"]
kinds: ["raster"]
extensions: ["urf"]
mime_types: []
platforms: []
developers: ["Apple"]
first_released: "<=2010"
date_basis: "sourced; the year in the oldest reader's source"
registry_ids:
  just_solve: "Unirast"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Unirast

Pages on their way to a printer, in AirPrint, Apple's way to print without a cable. AirPrint came out in November 2010.

## How to recognise it

Begins with the text `UNIRAST` and a zero byte. The extension is `.urf`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| CUPS library (C) | reads and writes; its source calls this part beta |
| [RasterView](https://www.msweet.org/rasterview/) | shows Apple, CUPS and PWG raster files |
| urftopdf in cups-filters 1.28.17 (C++) | converts to PDF; only 24-bit colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Apple.

- [Partial decoding of file format](https://github.com/AlanQuatermain/unirast/blob/f13000e7f9068e3d13cad22f1264365b2a001260/partial_decode.txt), Alan Quatermain
- [Grammar file](https://www.synalysis.net/Grammars/urf.grammar) for the program Synalyze It!

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CUPS Raster](../c/cups-raster.md) and [PWG Raster](../p/pwg-raster.md): made for the same purpose, and read by the same library

## Technical specification

Numbers are big-endian. The file header has 12 bytes: the signature and the number of pages. Each page has a header of 32 bytes and then its rows.

| Byte | Size | Meaning in the page header |
|---|---|---|
| 0 | 1 | bits per pixel |
| 1 | 1 | colours: 0 grey, 1 sRGB, 2 Lab, 3 Adobe RGB, 4 grey, 5 RGB, 6 CMYK |
| 2 | 1 | printing on both sides |
| 3 | 1 | quality |
| 4 | 1 | kind of paper |
| 5 | 1 | paper tray |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | dots per inch |

A row begins with a byte that says how often the whole row is repeated; 0 means that it stands once. Then come codes. From 0 to 127, the next pixel is repeated that number plus 1 times. From 129 to 255, that many different pixels follow, counted as 257 less the code. 128 fills the rest of the row with white.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Unirast), CC0
- <https://raw.githubusercontent.com/OpenPrinting/cups-filters/1.28.17/filter/urftopdf.cpp>
- <https://github.com/AlanQuatermain/unirast/blob/f13000e7f9068e3d13cad22f1264365b2a001260/partial_decode.txt>
- Date: <https://raw.githubusercontent.com/OpenPrinting/cups-filters/1.28.17/filter/urftopdf.cpp>
- [CUPS: `cups/raster-stream.c`](https://github.com/OpenPrinting/cups/blob/c65997923d90a2b79220d39440f80e842c335927/cups/raster-stream.c)
- <https://www.msweet.org/rasterview/>
- <https://en.wikipedia.org/wiki/AirPrint>
- <https://www.synalysis.net/Grammars/urf.grammar>
