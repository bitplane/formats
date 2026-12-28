---
id: marble-yb
name: "Marble Engine YB picture"
also_known_as: ["PRS"]
kinds: ["raster"]
extensions: ["prs", "yb"]
mime_types: []
platforms: ["Windows"]
developers: ["Marble"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Marble Engine YB picture

The picture format of Marble Engine, made by the Japanese visual novel maker Marble. It is packed with an LZ code of its own.

## How to recognise it

The file starts with `YB`; the fourth byte is 3 or 4.

## Versions and variants

| Bit of the third byte | Meaning |
|---|---|
| 0x80 | the pixels are stored as differences |
| 0x40 | packed a second time; only Crass knows this one |

The fourth byte is the number of bytes per pixel. arc_unpacker reads only 3.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns pictures with three bytes per pixel into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives and turns the pictures into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePRS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Marble/ImagePRS.cs)
- [arc_unpacker, `prs_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/ivory/prs_image_decoder.cc)
- [Crass, `MarbleEngine.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/MarbleEngine/MarbleEngine.cpp): dated June 2008; names the maker; has the second packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for marble-soft.com, the likely address of the maker, has no program.

## Related formats

- [DarkNiteSystem YP picture](../d/darknite-yp.md): GARbro calls it the forerunner

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `YB` |
| 0x02 | 1 | bits, see above |
| 0x03 | 1 | bytes per pixel, 3 or 4 |
| 0x04 | 4 | length of the packed data |
| 0x08 | 4 | length after the first unpacking |
| 0x0C | 2 | width |
| 0x0E | 2 | height |
| 0x10 | | packed data |

**First packing.** A byte with eight flags comes first, used from the top bit down. A flag 0 means one plain byte. A flag 1 means a control byte "a"; "b" is the byte after it:

| Bits of a, from the top | Meaning |
|---|---|
| 0nnnnn11 | n + 9 plain bytes follow |
| 0nnnnnmm (m below 3) | copy m + 2 bytes; distance n + 1 |
| 10nnnnnn | copy (low four bits of b) + 3 bytes; distance n × 16 + (high four bits of b) + 1 |
| 11nnnnnn | distance n × 256 + b + 1; one more byte gives the count |

For the last kind the count is the byte + 3, but 0xFE means 1,024 and 0xFF means 4,096. There is no separate window: copies come from the unpacked data itself. Distance 1 is the byte just before, and a copy may run into itself.

**Second packing** (bit 0x40, from Crass). A control byte below 0x80 means that this number + 1 plain bytes follow. In a control byte from 0x80 on, bits 5 and 6 give the size of a unit (0 to 3 mean 1 to 4 bytes), and the low five bits with the next byte give a count, high bits first. One unit follows and is repeated so many times.

**Differences** (bit 0x80). Each byte is added to the byte of the same colour in the pixel before, over the whole picture and across the ends of rows.

The pixels are blue, green, red and, with four bytes, alpha. The top row comes first.

## Open questions and notes

- **Units of 3 and 4 bytes:** in the second packing, Crass's code doesn't repeat the whole unit for these two sizes. For 3 bytes it reads only the first byte, for 4 it repeats another variable. It still moves on by 3 or 4 bytes, so this looks like a slip.
- **The third byte:** arc_unpacker takes any value but 0 as "differences"; GARbro and Crass test the bit 0x80.
- **Alpha:** if all alpha values are the same and not 255, GARbro doesn't use them.

## Sources

- [GARbro, `ImagePRS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Marble/ImagePRS.cs)
- [arc_unpacker, `prs_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/ivory/prs_image_decoder.cc)
- [Crass, `MarbleEngine.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/MarbleEngine/MarbleEngine.cpp)
