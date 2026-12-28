---
id: leaf-pak2-texture
name: "Leaf PAK2 textures"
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

# Leaf PAK2 textures

A file with 16-bit pictures, each put together from rectangles, from an archive kind (`.pak`) of the Windows games of Leaf, a label of the Japanese company Aquaplus. The name is the one used by the reader; the maker's name for it isn't known.

## How to recognise it

The bytes 88 33 67 82 (hex) at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | takes the pictures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `pak2_texture_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak2_group/pak2_texture_archive_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf PAK2 sprites](../l/leaf-pak2-sprite.md): the other picture from the same archives

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 24 | 2 | number of pictures |
| 26 | 2 | number of rectangles in the whole file |
| 28 | 4 | not known |
| 32 | 2 each | for each picture the number of its first rectangle, and one more value for the end |

Then 36 bytes for each rectangle:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 2 | left edge in the picture, with a sign |
| 10 | 2 | top edge, with a sign |
| 12 | 4 | not known |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 4 | not known |
| 24 | 4 | place of the pixels |
| 28 | 8 | not known |

After the last rectangle there are 36 more bytes, and the places are counted from their end. Each rectangle is stored for itself, with the bottom row first. A pixel is a u16 with blue in the lowest five bits, then green and red with five bits each; when the top bit is set the pixel is empty.

## Open questions and notes

- The bytes before offset 24 aren't read, but for the four at offset 4.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [arc_unpacker, `pak2_texture_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/pak2_group/pak2_texture_archive_decoder.cc)
