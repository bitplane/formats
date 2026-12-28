---
id: leaf-lfg
name: "Leaf LFG picture"
also_known_as: ["LFG", "LEAFCODE"]
kinds: ["raster"]
extensions: ["lfg"]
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
needs: ["date", "samples", "original software"]
---

# Leaf LFG picture

A 16-colour picture from the first Windows games of Leaf, a label of the Japanese company Aquaplus. It is used for backgrounds and figures. The two pixels of a byte are stored with their bits mixed.

## How to recognise it

Starts with the text `LEAFCODE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture |
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | its Python script writes a PNG |
| [toheart-nx](https://github.com/760194962/toheart-nx) | its Python script writes a PNG. Most of its commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Leaf/ImageLFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFG.cs)
- [arc_unpacker, `lfg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lfg_image_decoder.cc)
- [leaflegacy, `leaflegacy_images.py`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/tools/leaflegacy_images.py)
- [toheart-nx, `lfg.py`](https://github.com/760194962/toheart-nx/blob/0d16a7671aae17b5220528caa83f5febd3a1818e/tools/lfg.py): worked out from a game program of 1997
- [gbadev-ja-test, `th_bmp.c`](https://github.com/akkera102/gbadev-ja-test/blob/1215c5228c8cc7990b859b732bdfc63bdd953e89/119_toheart_gba/gbfs/exe/dec/th_bmp.c): turns the pictures into BMP files

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LF2 picture](../l/leaf-lf2.md): the 256-colour picture of the same games

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `LEAFCODE` |
| 8 | 24 | palette: 16 colours, each red, green, blue with 4 bits |
| 32 | 2 | left edge, in units of 8 pixels |
| 34 | 2 | top edge, in pixels |
| 36 | 2 | right edge, in units of 8 pixels |
| 38 | 2 | bottom edge |
| 40 | 1 | order of the pixels: 1 = in rows, 0 = in columns |
| 41 | 1 | number of the transparent colour |
| 42 | 2 | not known |
| 44 | 4 | size of the unpacked data |
| 48 | | packed data |

Both edges belong to the picture: the width is (right less left plus 1) x 8, the height is bottom less top plus 1.

**Palette.** The 48 values stand two to a byte, the upper half first. Each is multiplied by 17 to get 0 to 255.

**Packing.** An LZSS with a window of 4,096 zeroes, written from FEE hex on. The bytes aren't inverted, as they are in [Leaf LF2 picture](../l/leaf-lf2.md). A flag byte, read from the highest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is a u16 with the low byte first: the upper 12 bits are the place in the window, the low 4 bits are the length less 3.

**Pixels.** Each unpacked byte holds two pixels. Bits 7, 5, 3 and 1 make the number of the left one, bits 6, 4, 2 and 0 the number of the right one. In both cases the first bit named is the highest.

- **Rows:** from left to right, the top row first.
- **Columns:** the picture is cut into columns two pixels wide. Each is stored from top to bottom, the left column first.

## Open questions and notes

- For the order byte, GARbro takes only 1 as "in rows". arc_unpacker takes every value but 0.

## Sources

- Date: no source
- [GARbro, `Leaf/ImageLFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFG.cs)
- [arc_unpacker, `lfg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lfg_image_decoder.cc)
- [leaflegacy, `leaflegacy_images.py`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/tools/leaflegacy_images.py)
- [toheart-nx, `lfg.py`](https://github.com/760194962/toheart-nx/blob/0d16a7671aae17b5220528caa83f5febd3a1818e/tools/lfg.py)
- [gbadev-ja-test, `th_bmp.c`](https://github.com/akkera102/gbadev-ja-test/blob/1215c5228c8cc7990b859b732bdfc63bdd953e89/119_toheart_gba/gbfs/exe/dec/th_bmp.c)
