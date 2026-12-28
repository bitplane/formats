---
id: ijpds-inkjet-printer-data-stream
name: "IJPDS (Inkjet Printer Data Stream)"
also_known_as: ["Inkjet Printer Data Stream", "Kodak Versamark data stream"]
kinds: ["document, catalogue or container"]
extensions: ["ijpds", "ijp"]
mime_types: []
platforms: ["printers"]
developers: ["Kodak Versamark"]
first_released: "<=2004"
date_basis: "sourced limit: news of a program that converts to it, October 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# IJPDS (Inkjet Printer Data Stream)

The data that a computer sends to the large inkjet printers of Kodak Versamark. It holds pages with text, and also bitmaps and the pictures of the letters. It can be stored on a disk or a tape.

## How to recognise it

There are no fixed first bytes. The file is made of blocks of 4096 bytes. Each block starts with the number of bytes used (2 bytes, high byte first), and then come records with a length and a number for the kind.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [Synalyze It! and Hexinator](https://www.synalysis.net/) | show the records of a file with the grammar below, but not the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Andreas Pehnack: [`ijpds.grammar`](https://github.com/synalysis/Grammars/blob/d7559d0a9d00e975485b4cbc4b5ae062507c1131/ijpds.grammar), a list of all records. For the records with bitmaps it has the text of the manual
- [Just Solve the File Format Problem: IJPDS](http://fileformats.archiveteam.org/wiki/IJPDS)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. No page of the maker about it is known.

## Related formats

- [IPDS](../i/ipds-intelligent-printer-data-stream.md): IBM's data stream for printers, another format

## Technical specification

Numbers have the high byte first and no sign, unless said otherwise. Text is EBCDIC (code page 500).

**Block**, 4096 bytes: number of bytes used, these 2 included (2 bytes), then records.

**Record**: its length, the whole record included (2 bytes), a counter (1), the kind (1), then the data. The offsets below count from the start of the record, and the first byte is 0.

| Kind | Name | Meaning |
|---|---|---|
| 41 | `IBM` | bitmap |
| 62 | `CBM` | packed bitmap |
| 39 | `BOX` | filled box: height (2), width (2), and 0 white or 1 black (1) |
| 40 | `SLF` | how what follows is combined with the page |
| 19, 20 | `FDR`, `CDR` | a font, and one of its letters |
| 46, 47 | `FDM`, `SFM` | a font with up to 256 letters, or up to 65536 |
| 48, 61 | `CDM`, `CCD` | a letter for one of these two, plain or packed |
| 12 | `IML` | a line of text |
| 56 | `SRP` | place of the cursor: x, y (4 each) |
| 4, 5 | `SOD`, `SDC` | start of a document; 16 and 17 are the same with a protection |

There are about 30 more, mostly for the paper and the printer.

**Bitmaps.** `IBM`: height (2 bytes), width (2), unused (2), and at 10 the bitmap. `CBM`: height (2), width (2), unused (2), way of packing (2), 4 bytes that depend on it, and at 16 the packed data. The top left corner is put at the cursor, and then the cursor goes down by the height. In `CBM` each row is filled up with zeros to a multiple of 32 bits before it is packed. The only way of packing is number 1, a run-length coding by columns with 32 bits (RLEV32).

**Letters in `CDM`** (from offset 4):

| Offset | Size | Meaning |
|---|---|---|
| 4 | 2 | number of the letter |
| 6 | 1 | 0x80: used for all letters that are missing, 0x40: goes on in the next record |
| 7 | 1 | unused |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 8 | place of the picture from the cursor: x, y (4 each, with a sign) |
| 20 | 8 | way to the next letter: x, y (4 each, with a sign) |
| 28 |  | the bitmap |

Each row is filled up to a multiple of 16 bits. The highest bit of the first byte is the top left dot. In `CCD` there are 2 unused bytes at 28, the way of packing (2), 4 bytes that depend on it, and the packed data at 36. There each row has a multiple of 32 bits.

**Letters in `CDR`**: number of the letter (1), number of another letter that looks the same (1), 16-bit units in a row (1), flags (1), bitmap from offset 8. A bit in the flags says that the picture of the other letter is used, others how many dots of the last unit in a row are used. The height is in the font record `FDR`: rows (2), unused (1), space between lines (1), direction (1), number of the font (1), name (8).

If a letter goes on in another record, it is cut between two rows.

## Open questions and notes

- The packing RLEV32 isn't explained in the grammar, and no reader for it was found.
- The grammar doesn't say how the rows of `IBM` are filled up.
- Just Solve links to Kodak's own manual, which is gone from the web. The copies in the Wayback Machine are error pages.

## Sources

- Date: [Kodak Versamark and Emtex sign reseller agreement](https://whattheythink.com/news/21503-kodak-versamark-emtex-sign-reseller-agreement), WhatTheyThink, October 2004
- [`ijpds.grammar`](https://github.com/synalysis/Grammars/blob/d7559d0a9d00e975485b4cbc4b5ae062507c1131/ijpds.grammar)
- [Just Solve the File Format Problem: IJPDS](http://fileformats.archiveteam.org/wiki/IJPDS)
