---
id: leaf-lf2
name: "Leaf LF2 picture"
also_known_as: ["LF2", "LEAF256"]
kinds: ["raster"]
extensions: ["lf2"]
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

# Leaf LF2 picture

A picture of up to 256 colours from the Windows games of Leaf, a label of the Japanese company Aquaplus. It is used for backgrounds and for figures with one transparent colour.

## How to recognise it

Starts with the text `LEAF256` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture |
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | its Python script writes a PNG |
| [toheart-nx](https://github.com/760194962/toheart-nx) | its Python script writes a PNG. Most of its commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `lf2_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lf2_image_decoder.cc)
- [leaflegacy, `leaflegacy_images.py`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/tools/leaflegacy_images.py)
- [toheart-nx, `lf2.py`](https://github.com/760194962/toheart-nx/blob/0d16a7671aae17b5220528caa83f5febd3a1818e/tools/lf2.py)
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

- [Leaf LFG picture](../l/leaf-lfg.md): the 16-colour picture of the same games
- [Leaf LF3 picture](../l/leaf-lf3.md) and [Leaf LC3 picture](../l/leaf-lc3.md): the later kinds with more colours
- [Leaf LFF picture](../l/leaf-lff.md) and [Leaf LCF picture](../l/leaf-lcf.md): the 24-bit pictures with the same packing

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `LEAF256` and a zero byte |
| 8 | 2 | left edge on the screen |
| 10 | 2 | top edge |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | place of the pixels in the file (24 + 3 for each colour) |
| 18 | 2 | number of the transparent colour; FF hex or FFFF hex = none |
| 20 | 2 | not known; 0 |
| 22 | 2 | number of colours |
| 24 | 3 each | palette: blue, green, red |

toheart-nx reads the transparent colour as two bytes. leaflegacy reads one byte there, and only one byte for the number of colours.

Then come the pixels, one byte each, packed. The bottom row is first.

**Packing.** An LZSS in which every byte is stored inverted (255 less the value). After turning the bytes back:

- a flag byte, read from the highest bit, says for eight items whether each is a plain byte (1) or a copy (0);
- a copy is a u16 with the low byte first. Its upper 12 bits are a place in the window, its low 4 bits are the length less 3;
- the window has 4,096 bytes, starts as zeroes, and is written from FEE hex on.

## Open questions and notes

- The use of offset 20 isn't known.

## Sources

- Date: no source
- [arc_unpacker, `lf2_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lf2_image_decoder.cc)
- [leaflegacy, `leaflegacy_images.py`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/tools/leaflegacy_images.py)
- [toheart-nx, `lf2.py`](https://github.com/760194962/toheart-nx/blob/0d16a7671aae17b5220528caa83f5febd3a1818e/tools/lf2.py)
- [gbadev-ja-test, `th_bmp.c`](https://github.com/akkera102/gbadev-ja-test/blob/1215c5228c8cc7990b859b732bdfc63bdd953e89/119_toheart_gba/gbfs/exe/dec/th_bmp.c)
