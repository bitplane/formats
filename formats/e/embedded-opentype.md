---
id: embedded-opentype
name: "Embedded OpenType (EOT)"
also_known_as: ["EOT", "EOT font", "MicroType Express", "MTX"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["eot", "fntdata"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft", "Monotype"]
first_released: "<=2008"
date_basis: "sourced limit: the description given to the W3C is dated 5 March 2008 and says that the format had been in use for over 10 years"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Embedded OpenType (EOT)

Microsoft's format for fonts in web pages and documents: a header, then a TrueType or OpenType font. The font can be packed with MicroType Express by Monotype, which takes the outlines apart before packing them. The header can name the web addresses where the font may be used.

## How to recognise it

`4C 50` at offset 34, the version at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Internet Explorer | shows web pages with such fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: Embedded OpenType (EOT) File Format](https://www.w3.org/submissions/EOT/), given to the W3C
- [Monotype: MicroType Express (MTX) Font Format](https://www.w3.org/submissions/MTX/), with source code for the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenType and TrueType font](../o/opentype-font.md): what is inside
- [Web Open Font Format (WOFF)](../w/web-open-font-format.md) and [Web Open Font Format 2 (WOFF2)](../w/web-open-font-format-2.md): the formats that came after it

## Technical specification

The numbers of the header have the low byte first. Those of the font inside have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the file |
| 4 | 4 | size of the font data |
| 8 | 4 | version: 00010000, 00020001 or 00020002 (hexadecimal) |
| 12 | 4 | flags |
| 16 | 10 | PANOSE numbers, which describe the style |
| 26 | 1 | character set of Windows |
| 27 | 1 | 1 for italic |
| 28 | 4 | weight |
| 32 | 2 | permissions for use in documents |
| 34 | 2 | 504C (hexadecimal) |
| 36 | 16 | ranges of Unicode in the font |
| 52 | 8 | code pages in the font |
| 60 | 4 | checksum field of the table `head` |
| 64 | 16 | 0 |
| 80 | 2 | 0 |
| 82 | | four texts: family, style, version, full name |

A text has its length in bytes (2) and then its letters with 2 bytes each. Between two texts there are 2 bytes 0.

After the full name:

- Version 00010000: the font data.
- Version 00020001: 2 bytes 0, a text with the allowed web addresses, separated by zeros, and the font data.
- Version 00020002: the same, but after the addresses come a checksum (4), a code page (4), 2 bytes 0, a signature with its length (2, normally 0), flags (4) and length (4) of a second font for characters made by the user, that font, and then the font data.

The checksum is the sum of all bytes of the addresses, combined by exclusive or with 50475342 (hexadecimal).

| Flag | Meaning |
|---|---|
| 00000001 | has only the characters that are needed |
| 00000004 | packed with MicroType Express |
| 10000000 | each byte of the font data is combined with 50 (hexadecimal) by exclusive or. This is done last, so it has to be undone first |

**MicroType Express**

A version (1 byte, normally 3), the longest distance for copies (3), the offsets of the second and third block (3 + 3), and three blocks. The first starts at offset 10. Numbers have the high byte first. Each block is packed by itself:

- The first bit says whether runs of equal bytes were packed before. (Not in version 1.) Then come 24 bits with the unpacked size, before runs are undone. Bits are taken from the top of each byte.
- All else is written with three adaptive Huffman codes: *symbols*, *lengths* and *distances*. The last two have 8 values each.
- With n groups of 3 bits needed for the unpacked size, there are 256 + 8n + 3 symbols. 0 to 255 is a byte. The last three copy one byte from 2, 4 and 6 bytes before.
- Any other symbol is a longer copy. Less 256 it gives, divided by 8 and plus 1, the number of 3-bit groups of the distance. The rest of the division is the first group of the length. Its low 2 bits count, and if bit 2 is set, another group follows, from the *lengths*. The length is the number so made, plus 2. The distance is read from the *distances*, highest group first, plus 1.
- If the distance is 512 or more, the length is one more. The distance leads to the *end* of the string to be copied: it starts at the present place − distance − length + 1.
- Before the first byte one must imagine 7168 others: for k from 0 to 31 and j from 0 to 95 the pair k, j, then each value from 0 to 255 four times.
- If runs were packed, the first byte of the result is a mark. A mark followed by 0 is the mark itself. A mark followed by another number is a run of that length, and the byte to be repeated follows.

The Huffman trees start as full trees with the weight 1 at each symbol. For lengths and distances, all weights are then raised twice, in order. For the symbols, 256 and 257 are raised once, the copy from 2 bytes twelve times, and the copy from 4 bytes six times. After each symbol its weight grows by one. How nodes change places is in the source code of the description.

The first block unpacked is the font, with these changes:

- `loca` is empty.
- `cvt ` starts with the number of entries (2). Each entry is the difference to the one before. Below 238 it is a byte. 238: 2 bytes follow. 239 to 247: minus (238 × (value − 239) + next byte). 248 to 255: 238 × (value − 247) + next byte.
- `hdmx` and `VDMX` hold the difference to a guess, with few bits.
- `glyf` has the glyphs one after the other. Each starts with the number of contours. If that is 7FFF (hexadecimal), the real number and the box follow. If it is -1, the box and the parts follow. Otherwise there is no box. Then come the number of points of each contour (for the first one less, as in the original), the flags, the coordinates, and the number of values to be pushed first and the length of the instructions.

Numbers of points and lengths are *short* numbers, and flags and coordinates are stored in the same way, as described at [Web Open Font Format 2 (WOFF2)](../w/web-open-font-format-2.md).

The second block has the values that the instructions of each glyph push at their start, and the third the instructions without these pushes. In the second block a value is a byte below 250. 250: the value after it is negative. 251: the value two places back (A), then the next value, then A again. 252: A, a value, A, a value, A. 253: 2 bytes with sign. 254: the next byte plus 500. 255: the next byte plus 250.

## Open questions and notes

- The text and the source code of the MicroType Express description differ in two places. In the text, bit 2 of a group ends a length, and the longer minimum begins above 512. In the code, the bit means that more follows, and the limit is at 512 itself. This page follows the code.

## Sources

- [Microsoft: EOT File Format](https://www.w3.org/submissions/EOT/)
- [Monotype: MTX Font Format](https://www.w3.org/submissions/MTX/)
- Date: <https://www.w3.org/submissions/EOT/>
- [Microsoft: Embedded OpenType (EOT) File Format](https://www.w3.org/submissions/EOT/)
- [Monotype: MicroType Express (MTX) Font Format](https://www.w3.org/submissions/MTX/)
