---
id: laser-compact
name: "Laser Compact packed screen"
also_known_as: ["LC", "LCMP5", "Laser Compact 5.2"]
kinds: ["raster"]
extensions: ["plc", "lc"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["Hrumer"]
first_released: ">=1994"
date_basis: "sourced limit: the year of the first version of the program"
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

# Laser Compact packed screen

A packed ZX Spectrum screen, made by the program Laser Compact. Versions 4.0 and 5.2 pack in quite different ways. Both can also hold only one or two thirds of the screen.

## How to recognise it

Files of version 5.2 begin with the text `LCMP5`. Files of 4.0 have no signature; their first byte is 0, 1, 2, 8, 9 or 16.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 4.0 | whole bytes as codes | article |
| 5.2 | single bits as codes, a header with `LCMP5` | article |
| 5.2.1 | one bit more in each copy, for copies that run backwards | lc-js |

## What opens it

| Program | What it does |
|---|---|
| lc-js (JavaScript) | reads and writes 5.2.1; the parts of a screen have to be named by the caller; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Info Guide 5: analysis of the formats Laser Compact 4.0 and 5.2](https://zxpress.ru/ru/ezines/info-guide/05/analiz-formatov-ekrannoy-kompressii-laser-compact-4-0-i-5-2-dlya-zx-spectrum-opisanie-algoritmov): both packings step by step, with pieces of the unpacking routines, in Russian.
- [lc-js: `lc-js.js`](https://github.com/Bedazzle/lc-js/blob/01d5439f266a5961278764e356c8bdfc11231f04/lc-js.js): packing and unpacking for 5.2.1. Its [readme](https://github.com/Bedazzle/lc-js/blob/01d5439f266a5961278764e356c8bdfc11231f04/README.md) has a table of the header and names the makers of the older versions.

## Samples

None recorded yet.

## Original software

- [Laser Compact 4.0](https://vtrd.in/release.php?r=b1d686c95e6fa3ab6e24f1ba842945ce) (Hrumer, 1998, ZX Spectrum with TR-DOS): disk image at Virtual TR-DOS
- [Laser Compact 5.2](https://vtrd.in/release.php?r=d3edcc8b5c2c452797a83bba3dbe9087) (Hrumer, 2000): disk image at Virtual TR-DOS
- [Laser Compact 5.2](https://worldofspectrum.org/software?id=0021446) at World of Spectrum, which gives Dmitry Pyankov and 2002

None of them was opened for this page.

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md), the unpacked picture

## Technical specification

**Order of the bytes.** The bitmap is taken as three thirds. In each third the bytes go down a column of 64 pixel rows, then down the next column. The attributes follow in their usual order.

**Which part.** A byte tells what the file covers. It is the high byte of the gap between the end of the bitmap and its attributes.

| Value | Part |
| --- | --- |
| 0 | whole screen |
| 1, 2 | lower two thirds, lower third |
| 8, 16 | upper two thirds, upper third |
| 9 | middle third |

**Version 4.0.** The byte for the part, then codes. Letters stand for bits, and a distance is given as a negative 16-bit number.

| Code | Meaning |
| --- | --- |
| `11000000` | end |
| `11nnnnn0` | n plain bytes follow, 1 to 31 |
| `11nnnn01`, byte | this byte n times, 1 to 15 |
| `11000001`, n, byte | this byte n times; 0 means 256 |
| `11nnnn11` | n zero bytes, 1 to 15 |
| `11000011`, n | n zero bytes |
| `0nnnnhhh`, low | copy n + 1 bytes (2 to 16); distance = `11111hhh` and the low byte |
| `10nnnhhh`, low | the same with n + 1 bytes, but the source is read backwards |
| `00000hhh`, `nnnnnnnh`, low | copy n + 1 bytes; distance = `1111hhhh` and the low byte |
| `10000hhh`, `nnnnnnnh`, low | the same, but the source is read backwards |

**Version 5.2**

| Offset | Meaning |
| --- | --- |
| 0 | `LCMP5` |
| 5 | length of the rest, counted from the byte for the part; 2 bytes, low byte first |
| 7 | length n of an extra area that follows; in practice 0 |
| 8 + n | byte for the part |
| 9 + n | first byte of the screen, not packed |
| 10 + n | codes |

Codes are single bits, taken from a byte with the highest bit first. Whole bytes stand between them: when a code needs a byte, it is the next one that hasn't been read yet, and a new byte of bits is also fetched from that place when the old one is used up.

- Bit 1: the next byte is a plain one.
- Bit 0: a copy. A bit code gives the length and the high byte of the distance, both from the table; the low byte of the distance follows as a whole byte. Both bytes together are the distance as a negative 16-bit number. If the distance is more than 768, the length is 1 more.
- Only in 5.2.1: between the high byte and the low byte of the distance stands one more bit. 0 is a copy forwards. With 1 the source is read backwards from the place of the distance.

| Bits | High byte | Length | Bits | High byte | Length |
| --- | --- | --- | --- | --- | --- |
| `1` | FF | 2 | `0100011` | F4 | 12 |
| `011` | FE | 3 | `0100010` | F3 | 13 |
| `001` | FD | 4 | `0100001` | F2 | 14 |
| `01011` | FC | 5 | `0100000` | F1 | 15 |
| `01001` | FB | 6 | `0001011` | F0 | 16 |
| `00011` | FA | 7 | `0001010` | EF | 17 |
| `00001` | F9 | special | `0001001` | EE | 18 |
| `0101011` | F8 | 8 | `0001000` | ED | 19 |
| `0101010` | F7 | 9 | `0000011` | EC | 20 |
| `0101001` | F6 | 10 | `0000010` | EB | 21 |
| `0101000` | F5 | 11 | `0000001` | EA | 22 |
|  |  |  | `0000000` | E9 | 23 |

The special code is followed by a byte with a longer length: length = 257 − byte. The byte 0 is the end of the file. Then the table is used again for the high byte of the distance.

## Open questions and notes

- The article says that 5.2 no longer has copies that run backwards. lc-js has the extra bit for them and calls itself 5.2.1. Both use the text `LCMP5`, so the header doesn't tell which of the two a file is.
- The article counts the length at 5 as one byte, so its later places are one lower. A length of one byte would be too short for most screens, and lc-js writes two bytes.
- According to the article Hrumer's program used the ending `.PLC` and Burial Laser Compact by Sinn `.plc`.

## Sources

- [Info Guide 5: analysis of the formats Laser Compact 4.0 and 5.2](https://zxpress.ru/ru/ezines/info-guide/05/analiz-formatov-ekrannoy-kompressii-laser-compact-4-0-i-5-2-dlya-zx-spectrum-opisanie-algoritmov)
- [lc-js: `lc-js.js`](https://github.com/Bedazzle/lc-js/blob/01d5439f266a5961278764e356c8bdfc11231f04/lc-js.js)
- [readme](https://github.com/Bedazzle/lc-js/blob/01d5439f266a5961278764e356c8bdfc11231f04/README.md)
