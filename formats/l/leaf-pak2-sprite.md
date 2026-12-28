---
id: leaf-pak2-sprite
name: "Leaf PAK2 sprites"
also_known_as: []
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

# Leaf PAK2 sprites

A list of pictures with 8 or 16 bits for each pixel, each with a mask if it needs one, from an archive kind (`.pak`) of the Windows games of Leaf, a label of the Japanese company Aquaplus. The name is the one used by the reader; the maker's name for it isn't known.

## How to recognise it

The bytes 5F F8 6D 75 (hex) at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | takes the pictures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `pak2_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak2_group/pak2_image_archive_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf PAK2 textures](../l/leaf-pak2-texture.md): the other picture from the same archives

## Technical specification

All numbers have the low byte first. The file is a row of records. Each has four bytes that aren't known and then four bytes that say what it is:

| Bytes (hex) | Record |
|---|---|
| 5F F8 6D 75 | picture |
| 03 C5 0D A6 | mask for the picture before it |
| AF F6 4D 4E | end; 12 more bytes follow |

**Picture**, counted from the start of the record:

| Offset | Size | Meaning |
|---|---|---|
| 26 | 2 | bits for each pixel: 8 or 16 |
| 36 | 2 | width |
| 38 | 2 | height |
| 40 | | pixels, not packed |

**Mask:** 28 more bytes that aren't known, and then one byte for each pixel, from offset 36. 255 is solid.

In the picture the bottom row is first, in the mask the top row. An 8-bit pixel is shown as grey. A 16-bit pixel is a u16 with blue in the lowest five bits, then green and red with five bits each; when the top bit is set the pixel is empty.

## Open questions and notes

- The reader has no palette for the 8-bit pictures, so it isn't known whether they are really grey.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [arc_unpacker, `pak2_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak2_group/pak2_image_archive_decoder.cc)
