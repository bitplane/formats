---
id: leaf-lf3
name: "Leaf LF3 picture"
also_known_as: ["LF3", "LEAF64K", "TB1"]
kinds: ["raster"]
extensions: ["lf3", "tb1"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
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

# Leaf LF3 picture

A picture without a palette from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. A picture with the same signature, but with 24 bits for each pixel, is known from the maker TinkerBell.

## How to recognise it

Starts with the text `LEAF64K` and a zero byte.

## Versions and variants

| Ending | Maker | Bits for each pixel |
|---|---|---|
| `.lf3` | Leaf | 16 |
| `.tb1` | TinkerBell | 24 |

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the 16-bit pictures |
| [GARbro](https://github.com/crskycode/GARbro) | shows the 24-bit pictures |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | shows the 16-bit pictures, with code taken over from arc_unpacker. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `lf3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lf3_image_decoder.cc): the 16-bit picture
- [GARbro, `Cyberworks/ImageTB1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cyberworks/ImageTB1.cs): the 24-bit picture

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LF2 picture](../l/leaf-lf2.md): the same games' picture with a palette, with the same packing
- [Leaf LC3 picture](../l/leaf-lc3.md): the kind with transparency

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `LEAF64K` and a zero byte |
| 8 | 4 | not known; in [Leaf LF2 picture](../l/leaf-lf2.md) the place on the screen stands here |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | arc_unpacker: place of the pixels in the file. GARbro: a u16 with the bits for each pixel, which must be 24 |
| 24 | | GARbro: the pixels start here |

Both readings of offset 16 fit a file whose pixels start at 24.

The pixels are packed as in [Leaf LF2 picture](../l/leaf-lf2.md). The bottom row is first.

- **16 bits:** a u16 for each pixel, with blue in the lowest five bits, then five bits of green and five of red. The top bit isn't used.
- **24 bits:** blue, green, red.

## Open questions and notes

- If GARbro's reading is wrong, nothing in the file tells the two kinds apart but the size of the unpacked data.
- A search of public code found no reader that knows both kinds.

## Sources

- Date: no source
- [arc_unpacker, `lf3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lf3_image_decoder.cc)
- [GARbro, `Cyberworks/ImageTB1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cyberworks/ImageTB1.cs)
