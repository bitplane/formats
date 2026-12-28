---
id: leaf-lc3
name: "Leaf LC3 picture"
also_known_as: ["LC3", "LEAFC64"]
kinds: ["raster"]
extensions: ["lc3"]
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

# Leaf LC3 picture

A 16-bit picture with transparency from Windows visual novels of Leaf, a label of the Japanese company Aquaplus.

## How to recognise it

Starts with the text `LEAFC64` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | shows the picture, with code taken over from arc_unpacker. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `lc3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lc3_image_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LF3 picture](../l/leaf-lf3.md): the kind without transparency
- [Leaf LCF picture](../l/leaf-lcf.md): the 24-bit picture with transparency

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `LEAFC64` and a zero byte |
| 8 | 4 | not known; in [Leaf LF2 picture](../l/leaf-lf2.md) the place on the screen stands here |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | place of the transparency in the file |
| 20 | 4 | place of the colours; they go on to the end of the file |

The transparency and the colours are packed each for itself, as described for [Leaf LF2 picture](../l/leaf-lf2.md). In both the bottom row is first.

- **Transparency:** one byte for each pixel, of which five bits are used. The reader multiplies it by 8.
- **Colours:** a u16 for each pixel, with blue in the lowest five bits, then five bits of green and five of red. The top bit isn't used.

## Open questions and notes

- A search of public code found only ports of arc_unpacker's reader.

## Sources

- Date: no source
- [arc_unpacker, `lc3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lc3_image_decoder.cc)
