---
id: ism-isg
name: "ISM engine ISG picture"
also_known_as: ["ISG"]
kinds: ["raster"]
extensions: ["isg"]
mime_types: []
platforms: ["Windows"]
developers: ["ISM"]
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

# ISM engine ISG picture

Packed pictures with up to 256 colours from the ISM engine for Japanese visual novels. One kind only holds the blocks that differ from another picture.

## How to recognise it

The file starts with `ISM IMAGEFILE` and a zero byte.

## Versions and variants

| Byte 16 | Packing |
|---|---|
| 0x10 | run-length |
| 0x21 | LZSS with a window of 2,048 bytes |
| 0x34 | blocks that differ from another picture, packed with the same LZSS |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns kinds 0x10 and 0x21 into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageISG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ism/ImageISG.cs): all three kinds
- [arc_unpacker, `isg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/ism/isg_image_decoder.cc): kinds 0x10 and 0x21. [CrySirror](https://github.com/xmoezzz/CrySirror) has a reader made after this one

## Samples

None recorded yet.

## Original software

No game is linked yet: archive.org was searched for the games that GARbro names for the maker ISM.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 14 | `ISM IMAGEFILE`, 0 |
| 0x10 | 1 | kind |
| 0x11 | 4 | packed size |
| 0x15 | 4 | unpacked size |
| 0x19 | 4 | not used by the readers |
| 0x1D | 2 | width |
| 0x1F | 2 | height |
| 0x21 | 2 | not used by the readers |
| 0x23 | 1 | number of colours; 0 = 256 |
| 0x30 | | palette, with blue, green, red and an unused byte for a colour; then the packed pixels |

A pixel is the number of its colour. The bottom row comes first.

**Kind 0x10.** A flag byte, read from the lowest bit, goes with eight items. 0 = one plain byte. 1 = a byte and a count; the byte is written count + 2 times.

**Kind 0x21.** The window has 2,048 bytes, filled with zeroes, and writing starts at 0x7F7. A flag byte, read from the top bit, goes with eight items. 0 = one plain byte. 1 = a copy of two bytes: the top five bits of the first plus 3 are the length; its low three bits and the second byte are the place in the window.

**Kind 0x34.** In the place of the palette stands:

| Offset | Size | Meaning |
|---|---|---|
| 0x30 | 16 | name of the picture it builds on, which must have the same size |
| 0x40 | 4 | number of blocks |
| 0x44 | 4 | packed size of the blocks |
| 0x48 | width × height ÷ 128 | one bit for each block of 4 × 4 pixels, lowest bit first: 1 = there is a new block |
| then | | the new blocks, 16 bytes each, packed as in kind 0x21 |

The palette is that of the other picture, which can itself build on a further one. GARbro's author has seen chains of 18.

## Open questions and notes

- With fewer than 256 colours, arc_unpacker takes a palette of just that many colours. GARbro always reads 256. The packed data then start at different places, so one of them must be wrong for such files.

## Sources

- Date: no source
- [GARbro, `ImageISG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ism/ImageISG.cs)
- [arc_unpacker, `isg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/ism/isg_image_decoder.cc)
- [CrySirror](https://github.com/xmoezzz/CrySirror)
