---
id: singer-csd-embroidery
name: "Singer CSD embroidery"
also_known_as: ["CSD", "POEM", "Huskygram", "Singer EU"]
kinds: ["vector"]
extensions: ["csd"]
mime_types: []
platforms: []
developers: ["Singer"]
first_released: "<=1999"
date_basis: "sourced limit: the oldest list found that names it"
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

# Singer CSD embroidery

An encrypted pattern for the POEM, Huskygram and Singer EU home embroidery machines. It holds 16 thread colours, the order in which they are used and the stitches.

## How to recognise it

In the first kind (type I), byte 0 is `7C` and byte 2 is `C3`. The second kind has other values there. Nearly everything after byte 8 is encrypted.

## Versions and variants

| Type | What Wilcom's manual says |
|---|---|
| I | the older one |
| II | came with version 1.2B of the CS software for the POEM machine and is also used by the Singer EU software. It holds the colours of the threads as red, green and blue, and a small picture of the pattern |

libembroidery reads both in the same way, apart from the encryption.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery) (used by Embroidermodder) | reads; its writer is not finished |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | in its list of formats, as POEM and Singer EU |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/e4/en/MainHelp/Production/output/Save_designs_in_Singer_CSD_format.htm) | writes both types; its list of formats has it to read and to write |

pyembroidery has no reader for it.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

One search found no layout from the maker.

- [libembroidery: `format-csd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-csd.c): the reader used here
- [Wilcom EmbroideryStudio: save designs in Singer CSD format](https://docs.wilcom.com/embroiderystudio/e4/en/MainHelp/Production/output/Save_designs_in_Singer_CSD_format.htm): the two types and their use
- [MacEmbroidery user's manual](https://archive.org/details/mac-embroidery-users-manual): the manual of a Mac program for the POEM 500

## Samples

None recorded yet.

## Original software

The files come from the programs for the machines, which were not found. Archive.org has only a [disc of Singer Futura software](https://archive.org/details/singer-futura-2004) of 2004, for a later machine. Whether it writes this format isn't known. The files that the web archive has of singerco.com are pages and designs in other formats.

## Related formats

- [Singer XXX](../s/singer-xxx-embroidery.md): for Singer's larger machines

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | identifier, not encrypted |
| 8 | 48 | 16 colours: red, green, blue |
| 56 | 2 | not known |
| 58 | 14 | order of the colours, one byte for each change |
| 72 | 3 each | stitch records |

**Encryption.** Two tables are made first, one of 479 bytes and then one of 501, from a chain of 32-bit numbers. Each number is the last one times `41C64E6D` plus `3039`, and the table gets bits 16 to 23 of it. The chain starts from `0C` for type I and from byte 0 of the file for type II.

For a byte at place p in the file:

1. For type I, use p as it is. For type II, replace the lowest 8 bits of p by the entry with that number in a fixed table of 256 bytes, which is in the reader's source. Each run of 768 bytes has two exceptions: 256 is taken away from p for the bytes at 256, 257 and 512 in the run.
2. Combine the byte with entry (p mod 501) of the second table by exclusive or.
3. Take away entry (p mod 479) of the first table.

**Stitches.** One record is a control byte, the vertical move and the horizontal move. Moves are in tenths of a millimetre and count from the last position.

| Control byte | Meaning |
|---|---|
| `F8`, `87`, `91` | end |
| bit 5 (`20`) set | the horizontal move is negative |
| bit 6 (`40`) set | the vertical move is negative |
| lowest 5 bits 0 | stitch |
| bit 2 or 3 set | change to the next colour in the order; the move isn't used |
| any other | cut the thread |

## Open questions and notes

- libembroidery takes a file as type II only if both byte 0 and byte 2 differ from type I. A type II file with one of them the same would be read wrongly.
- For the first change of colour the reader takes the entry before the first one in the order, for the second change the first one, and so on. That looks like a slip.
- Where the small picture in type II is stored isn't known.
- In the source, the place p is the position after the byte has been read, less one. This holds only if the program reads the byte before it asks for the position, and the C language leaves that order open.

## Sources

- Date: <http://web.archive.org/web/20070622143700/http://www.achatina.de:80/sewing/help/exxxhelp/EXXXHELP.HTM> (help of the converter eXXXterminator 2.5, February 1999, names CSD among the formats that it can't read)
- [Embird: file formats](https://www.embird.net/sw/embird/formats.htm)
- [Wilcom EmbroideryStudio: supported machine file formats](https://docs.wilcom.com/embroiderystudio/27/en/OnlineHelp/Management/formats/formats-7.htm)
- [libembroidery: `format-csd.c`](https://github.com/Embroidermodder/libembroidery/blob/b6ce12cbd199f71fe0b5c6e2645a6e2b9901acc8/format-csd.c)
- [Wilcom EmbroideryStudio: save designs in Singer CSD format](https://docs.wilcom.com/embroiderystudio/e4/en/MainHelp/Production/output/Save_designs_in_Singer_CSD_format.htm)
