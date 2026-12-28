---
id: ffa-system-pt1
name: "FFA System PT1 picture"
also_known_as: ["PT1"]
kinds: ["raster"]
extensions: ["pt1"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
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

# FFA System PT1 picture

The picture of FFA System, a Japanese engine for visual novels; its archives carry the name `FFA SYSTEM G-SYS`. A picture has 24 bits and may have an alpha part.

## How to recognise it

The first number is 0, 1, 2 or 3; the second is −1 (four bytes FF). Crass also handles files with this ending that are plain BMP files.

## Versions and variants

| Type | Contents |
|---|---|
| 0 | colours, packed with LZSS |
| 1 | grey, packed with LZSS |
| 2 | colours, packed with a code of bits |
| 3 | as type 2, and an alpha part |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four types |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns type 0 into a BMP; it has no code for the others |
| [amanomiko_pt1.py](https://github.com/YuriSizuku/GalgameReverse/tree/f464b803ae344b7e09a429786977e0ff10a19be2/project/ffa) | a script that unpacks type 0 and packs it again |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePT1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ffa/ImagePT1.cs): all four types
- [Crass, `FFA SYSTEM.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/FFA%20SYSTEM/FFA%20SYSTEM.cpp): type 0, with names for the fields
- [GalgameReverse, `amanomiko_pt1.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/ffa/src/amanomiko_pt1.py): type 0

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the games that GARbro names, among them Dokusen Kango, Himawari Oka and Seikoujo Claudia, and for 天巫女姫 and くノ一桔梗.

## Related formats

None known.

## Technical specification

All numbers have the low byte first and are four bytes long.

| Offset | Meaning |
|---|---|
| 0x00 | type |
| 0x04 | −1 |
| 0x08 | x position |
| 0x0C | y position |
| 0x10 | width |
| 0x14 | height |
| 0x18 | packed size |
| 0x1C | unpacked size: width × height × 3 |
| 0x20 | the data |

The script of GalgameReverse has width and height the other way round; GARbro and Crass agree with each other.

**LZSS.** The window has 4,096 bytes and is filled from 0xFEE. A flag byte serves eight steps, lowest bit first. 1 stands for a plain byte. 0 stands for a copy of two bytes: the first byte and the high half of the second make the place in the window, the low half is the length less 3. The window isn't empty at the start. It holds, in this order: every value from 0 to 255 thirteen times, the values 0 to 255, the values 255 to 0, 128 zeroes, 110 spaces and 18 zeroes.

**Type 0** gives blue, green, red for each pixel. **Type 1** gives one byte for each pixel, which counts for all three colours.

**Type 2** is a stream of bits, lowest bit of each byte first. The first pixel is plain. In the tables below the bits stand in the order in which they come.

The rest of the first row is compared with the left neighbour, and the first pixel of every other row with the one above:

| Bits | Meaning |
|---|---|
| `1` | the same colour |
| `01` | the same colour with three differences added |
| `00` | 24 plain bits |

All other pixels:

| Bits | Meaning |
|---|---|
| `1` | left + above − upper left, with differences |
| `01` | left + above − upper left |
| `0011` | the left pixel |
| `0010` | the left pixel with differences |
| `0001` | 24 plain bits |
| `000000` | the upper left pixel |
| `000010` | the upper left pixel with differences |
| `000001` | the pixel above |
| `000011` | the pixel above with differences |

Differences come for blue, green and red in turn. Each is one of these codes:

| Bits | Difference |
|---|---|
| `1` | 0 |
| `010`, `001` | 1, −1 |
| `0110`, `0111` | 2, −2 |
| `0001` | −3 |
| `0000111`, `0000110` | 3, −4 |
| `0000101`, `0000100` | 4, −5 |
| `0000011`, `0000010` | 5, −6 |
| `0000001` | 6 |
| 7 zeroes, then `11`, `10`, `01` | −7, 7, −8 |
| 9 zeroes, then `11`, `10`, `01` | 8, −9, 9 |
| 11 zeroes, then `11`, `10`, `01` | −10, 10, −11 |
| 13 zeroes, then `11`, `10`, `01`, `00` | 11, −12, 12, −13 |

**Type 3** has the data of type 2. After them come a size and that many bytes of LZSS, which give one alpha byte for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePT1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ffa/ImagePT1.cs)
- [Crass, `FFA SYSTEM.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/FFA%20SYSTEM/FFA%20SYSTEM.cpp)
- [GalgameReverse, `amanomiko_pt1.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/ffa/src/amanomiko_pt1.py)
