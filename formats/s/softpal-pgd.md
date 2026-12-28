---
id: softpal-pgd
name: "Softpal PGD picture"
also_known_as: ["PGD", "GE picture", "PGD3"]
kinds: ["raster"]
extensions: ["pgd"]
mime_types: []
platforms: ["Windows"]
developers: ["Softpal", "Amuse Craft"]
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
needs: ["date", "samples", "documentation"]
---

# Softpal PGD picture

Packed pictures of the Japanese visual novel engine of Softpal, later named Amuse Craft, and of its brands. Six kinds share the ending `.pgd`. One of them holds only the changes to another picture.

## How to recognise it

Look at these places:

| Place | Bytes | Kind |
|---|---|---|
| 0x00 | `GE`, a space, 0 | GE |
| 0x00, 0x1C | `GE`, 0x1C, 0; and `11_C` | 11_C |
| 0x18 | `00_C` | 00_C |
| 0x00 | `PGD3` or `PGD2` | changes to another picture |
| none | the width and height at 0x08 and 0x0C are the same as those of a TGA header at 0x18 | TGA |

## Versions and variants

| Kind | Contents |
|---|---|
| TGA | a short header before a TGA file |
| 00_C | a packed TGA file |
| 11_C | 32-bit picture, one colour after the other |
| GE, method 1 | 32-bit picture, one colour after the other |
| GE, method 2 | brightness and colour difference, like JPEG or video; no alpha |
| GE, method 3 | 24-bit or 32-bit with a filter for each row |
| PGD2, PGD3 | rectangle to combine with a GE picture |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns GE (methods 2 and 3) and 00_C into PNG |
| [msg-tool](https://github.com/lifegpc/msg-tool) | reads and writes GE, PGD2 and PGD3; its repository has a file with instructions for AI helpers (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImagePGD.cs): all kinds
- [arc_unpacker, `pgd_ge_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/amuse_craft/pgd_ge_image_decoder.cc) and [`pgd_c00_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/amuse_craft/pgd_c00_image_decoder.cc)
- [msg-tool, `base.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/base.rs), [`ge.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/ge.rs) and [`pgd3.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/pgd3.rs)

## Samples

None recorded yet.

## Original software

- [Nanatsuiro Drops Pure!!](https://archive.org/details/nanatsuiro-drops-pure-japan-shokai-genteiban-ps2), PlayStation 2, Japan, a game of Softpal's brand Unison Shift for all ages. Whether it has the format is unproven

## Related formats

- [Softpal BPIC picture](../s/softpal-bpic.md) and [Softpal PIC picture](../s/softpal-pic.md): other pictures of the same maker
- [TGA](../t/tga.md): what is inside two of the kinds

## Technical specification

Numbers have the low byte first.

**GE**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GE`, 0x20, 0 |
| 0x04 | 4 | x position, signed |
| 0x08 | 4 | y position, signed |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 4 | width of the whole canvas, by msg-tool |
| 0x18 | 4 | height of the whole canvas, by msg-tool |
| 0x1C | 2 | method: 1, 2 or 3 |
| 0x1E | 2 | not known |
| 0x20 | 4 | length after unpacking |
| 0x24 | 4 | length of the packed data |
| 0x28 | | packed data |

Packing: a control byte holds eight flags, the lowest bit first.

- Flag 0: a byte n, then n plain bytes.
- Flag 1: a 2-byte number. Its upper 12 bits are the distance back from the place being written, so 1 is the byte just before. If bit 3 is set, the length is the lower 3 bits plus 4. If not, the length is the lower 3 bits x 256, plus the next byte, plus 4.

There is no separate window with a fill value.

After unpacking:

- Method 1: four planes of one byte per pixel: alpha, red, green, blue.
- Method 2: two planes with a quarter of the pixels each, signed values A and B, and then one brightness value Y for every pixel. Each pair A, B belongs to 2 x 2 pixels. Blue = Y + 226 x A / 128, green = Y - (43 x A + 89 x B) / 128, red = Y + 179 x B / 128, all limited to 0 to 255.
- Method 3: a header of 8 bytes (2 bytes not known, bits per pixel, width, height, 2 bytes each), then one byte per row with its filter, then the rows.

| Filter byte | The value is taken away from |
|---|---|
| bit 0 set | the pixel to the left; the first pixel is plain |
| bit 1 set | the pixel above |
| neither | the mean of the pixel above and the one to the left, rounded down; the first pixel is plain |

Pixels in method 3 are blue, green, red and, with 32 bits, alpha. The top row comes first.

**PGD2 and PGD3**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PGD2` or `PGD3` |
| 0x04 | 2 | x position on the other picture |
| 0x06 | 2 | y position |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 2 | bits per pixel |
| 0x0E | 34 | name of the other picture, ended by 0 |
| 0x30 | 4 | length after unpacking |
| 0x34 | 4 | length of the packed data |
| 0x38 | | packed data |

The data is packed like GE and holds the filter bytes and rows of method 3, without the 8-byte header. Combine each byte with the same byte of the other picture by exclusive or.

**11_C**

The positions, width and height are at the same places as in GE. `11_C` is at 0x1C, the length after unpacking at 0x20, the packed length at 0x24 and the data at 0x28. After unpacking there are four planes: blue, green, red, alpha.

**00_C**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | x position, signed |
| 0x04 | 4 | y position, signed |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 8 | not known |
| 0x18 | 4 | `00_C` |
| 0x1C | 4 | length after unpacking |
| 0x20 | 4 | length of the packed data; arc_unpacker says that it includes the 12 bytes from 0x18 on |
| 0x24 | | packed data; a TGA file after unpacking |

11_C and 00_C are packed in another way than GE. The control bytes work the same, but with flag 1 a 2-byte place and a 1-byte length follow. The place counts from the start of the unpacked data, from 0, as long as no more than a limit has been written. After that it counts from the point that lies this limit back from the place being written. The limit is 3,000 bytes for 00_C and 4,092 for 11_C.

**TGA**

The first 16 bytes are the same as in 00_C. The TGA file starts at 0x18.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Softpal/ImagePGD.cs)
- [arc_unpacker, `pgd_ge_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/amuse_craft/pgd_ge_image_decoder.cc)
- [`pgd_c00_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/amuse_craft/pgd_c00_image_decoder.cc)
- [msg-tool, `base.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/base.rs)
- [`ge.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/ge.rs)
- [`pgd3.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/softpal/img/pgd/pgd3.rs)
