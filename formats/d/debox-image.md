---
id: debox-image
name: "debox.library image"
also_known_as: ["DeBox"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga", "Amiga CDTV", "Amiga CD32"]
developers: ["Commodore"]
first_released: "<=1992"
date_basis: "sourced limit: the copyright year of the CDTV Developer Reference Manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# debox.library image

A packed picture for `debox.library`, which is part of the ROM of Commodore's CDTV and Amiga CD32. Christian Buchner's datatype names the CD "Hören und Sehen" of Commodore Germany and the game "Defender of the Crown II" as places where such files are found.

## How to recognise it

There is no fixed signature. The first byte is a checksum over the other 15 bytes of the chunk header, the second byte is 1, and the number at position 12 plus 16 is the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DeBox datatype 40.2](https://aminet.net/util/dtype/DeBox_DT40.2.readme) | reads, on an Amiga |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DeBox datatype 40.2](https://aminet.net/util/dtype/DeBox_DT40.2.readme) by Christian Buchner, with source code
- [CDTV Developer Reference Manual](https://archive.org/details/CDTV_Developer_Reference_Manual), Commodore, 1992: names the library and SBox, the packing program. It has no layout

## Samples

None recorded yet.

## Original software

- Defender of the Crown II for the Amiga CD32, in the [Redump collection](https://archive.org/details/RedumpAmigaCD32), and its [manual](https://archive.org/details/Defender_Of_The_Crown_II_1993_Commodore) (1993)

The CD "Hören und Sehen" was not found; the Internet Archive and the web were searched. Commodore gave developers a packing program, SBox, on its CDTV Tools Disk. No copy of the disk was found; the Internet Archive was searched by title.

## Related formats

None known.

## Technical specification

From the source of the datatype. No second reader was found. High byte first.

A file is a row of chunks that sit inside one outer chunk. Each chunk starts with 16 bytes:

| Position | Size | Meaning |
|---|---|---|
| 0 | 1 | checksum |
| 1 | 1 | 1 |
| 2 | 2 | not known |
| 4 | 1 | flags |
| 5 | 1 | packing method |
| 6 | 1 | bit plane to fill |
| 7 | 1 | bit plane to refer to |
| 8 | 4 | length after unpacking |
| 12 | 4 | length of the data that follow |

**Checksum.** Start with 1. For each of the bytes 1 to 15, add the byte and turn the 8-bit sum right by one bit.

**Flags**

| Bit | Meaning |
|---|---|
| `80` | another chunk follows |
| `40` | the data hold more chunks. They are unpacked first; their first 4 bytes are the length needed |
| `20` | the result is combined with the reference plane by exclusive or |
| `10` | the last byte of the data is not used |

**First inner chunk.** It describes the picture:

| Position | Size | Meaning |
|---|---|---|
| 0 | 4 | length |
| 4 | 4 | position of the palette |
| 8 | 4 | position of structures that are not understood |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 1 | number of bit planes |
| 17 | 1 | not known |
| 18 | 2 | Amiga screen mode |
| 20 | 1 | number of colours |
| 21 | 1 | number of the structures that are not understood |
| 22 | 2 | not known |
| 24 | 4 | 0 |

A colour is 2 bytes: four unused bits, then 4 bits each for red, green and blue. Each later chunk fills one bit plane.

**Packing methods**

| Method | How it works |
|---|---|
| 0 | not packed |
| 1 | LZSS. A flag byte is used from its lowest bit up. 1: one byte as it is. 0: two bytes for a copy. The distance back is the first byte plus 256 × the high four bits of the second; the length is the low four bits plus 3 |
| 2 | down the columns, see below |
| 3 | the whole plane is one value |
| 4 | like 1, but a copy is changed on the way: after the two bytes come as many bytes as the length says. Each one gives two bytes of the result: a copied byte minus its high four bits, then the next copied byte minus its low four bits. The four bits are taken as signed |
| 5 | down the columns, see below |

Methods 2 and 5 start with 2 bytes that give the length of a row. They fill the plane column by column: from the top row down, then the next column of bytes.

- Method 2: 0 is followed by a count of bytes to copy from the same place of the reference plane. 1 to 127 is followed by that many bytes. From 128 on, the next byte is repeated 256 minus this number of times.
- Method 5: a third byte is the marker. A marker in the data is followed by a count and the value to repeat. Any other byte stands for itself.

## Open questions and notes

- For method 3 the source of the datatype calls `memset` with two arguments in the wrong order. The meaning "fill with one value" comes from the name it gives the method.

## Sources

- Date: [CDTV Developer Reference Manual](https://archive.org/details/CDTV_Developer_Reference_Manual), copyright 1992 by Commodore
- [DeBox datatype 40.2](https://aminet.net/util/dtype/DeBox_DT40.2.readme)
