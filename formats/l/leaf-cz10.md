---
id: leaf-cz10
name: "Leaf CZ10 picture"
also_known_as: ["CZ10"]
kinds: ["raster"]
extensions: []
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

# Leaf CZ10 picture

A file with one or more pictures, packed row by row with zlib, from Windows visual novels of Leaf, a label of the Japanese company Aquaplus.

## How to recognise it

Starts with the text `cz10` in small letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | takes out the pictures, if they have alpha |
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | plays the games again and reads pictures with 1, 3 or 4 channels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `cz10_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/ar10_group/cz10_image_archive_decoder.cc)
- [leaflegacy, `cz10.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/cz10.rs)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf LGF picture](../l/leaf-lgf.md): the unpacked picture of the same maker
- [PNG](../p/png.md): which also changes rows before packing them

## Technical specification

Numbers have the low byte first, but for the size of a row.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `cz10` |
| 4 | 4 | number of pictures |
| 8 | 16 each | for each picture: u16 width, u16 height, u32 not known, u32 size of the data, u32 number of channels |

Then the data of the pictures, one after the other. A picture is stored row by row, the top row first. A row starts with a byte:

| Byte | The row |
|---|---|
| 0 | plain bytes |
| 1 | packed |
| 2 | packed; each byte is the byte before it less the stored value. The first byte is plain |
| 3 | packed; each byte is the byte in the row above less the stored value. Above the first row are zeroes |

A packed row has a u16 with its size, **high byte first**, and then a zlib stream. The bytes of a row are sorted by channel: first all values of blue, then green, red and alpha. In kind 2 the byte before the first green value is the last blue one, and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [arc_unpacker, `cz10_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/ar10_group/cz10_image_archive_decoder.cc)
- [leaflegacy, `cz10.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/cz10.rs)
