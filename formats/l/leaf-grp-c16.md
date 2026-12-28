---
id: leaf-grp-c16
name: "Leaf GRP, C16 and MSK picture"
also_known_as: ["GRP", "C16", "MSK"]
kinds: ["raster"]
extensions: ["grp", "c16", "msk"]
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

# Leaf GRP, C16 and MSK picture

A 256-colour picture from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. It is split over three files with the same name: the pixels in `.grp`, the colours in `.c16` and the transparency in `.msk`.

## How to recognise it

There is no text to go by. In a `.grp` file, width x height plus 4 or 8 bytes of header give the length of the file, or a little less.

## Versions and variants

| Header of `.grp` | What it has |
|---|---|
| 4 bytes | width, height |
| 8 bytes | left edge, top edge, width, height |

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture, with its colours and mask when the other files are there |
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | plays the games again; its Python script writes a PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `grp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak1_group/grp_image_decoder.cc)
- [leaflegacy, `grp.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/grp.rs)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LF2 picture](../l/leaf-lf2.md): the 256-colour picture in one file

## Technical specification

All numbers have the low byte first.

**`.grp`:** the header as in the table above, each value a u16. Then one byte for each pixel, not packed, with the top row first. arc_unpacker takes a file for the 8-byte kind only when both edges are 0.

**`.c16`:** a u16 with the number of colours, then four bytes for each: its number, blue, green, red. Colours that aren't named keep what the picture before it left there.

**`.msk`:** one byte for each pixel, without a header. 0 is solid and 255 is empty.

## Open questions and notes

- leaflegacy accepts files with more bytes after the pixels.

## Sources

- Date: no source
- [arc_unpacker, `grp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak1_group/grp_image_decoder.cc)
- [leaflegacy, `grp.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/grp.rs)
