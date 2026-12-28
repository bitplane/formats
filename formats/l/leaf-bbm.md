---
id: leaf-bbm
name: "Leaf BBM picture"
also_known_as: ["BBM"]
kinds: ["raster"]
extensions: ["bbm"]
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

# Leaf BBM picture

A large picture cut into equal parts, each with its own palette of up to 256 colours, from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. It isn't the IFF brush file, which can have the same ending.

## How to recognise it

There is no text to go by. The sizes of the header have to fit: width of a part x parts across gives the width of the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `bbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/kcap_group/bbm_image_decoder.cc)

## Samples

None recorded yet.

## Original software

Not found for certain. These are games for Windows by the same maker, but whether they have this format isn't known:

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game
- [Tenerezza](https://archive.org/details/TenerezzaPC) (Aquaplus, 2003, Windows)
- [Utawarerumono: Prelude to the Fallen](https://archive.org/details/utawarerumono-prelude-to-the-fallen) (Aquaplus, 2021, Windows)

The maker's site aquaplus.jp was looked at, and the web archive's list of leaf.aquaplus.co.jp; neither showed an old game or a trial version. None of them was opened for this page.

## Related formats

- [Leaf BJR picture](../l/leaf-bjr.md): a picture from the same archives
- [TGA](../t/tga.md): the parts look like it

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width of the picture |
| 2 | 2 | height |
| 4 | 2 | width of a part |
| 6 | 2 | height of a part |
| 8 | 2 | parts across |
| 10 | 2 | parts down |
| 12 | 4 | size of a part in bytes |

The parts follow, from left to right and then down. Each has a header of 18 bytes, of which the reader uses only the number of colours, a u16 at offset 5. Then come the palette, with blue, green, red and alpha for each colour, and one byte for each pixel. The top row is first.

## Open questions and notes

- The header of a part has the length of a [TGA](../t/tga.md) header, and the number of colours stands where a TGA file has it. The reader doesn't say that it is one.
- The maker's published source names the ending `.bbm`, but doesn't read it there: the lines are empty.
- A search of public code found only ports of arc_unpacker's reader.

## Sources

- Date: no source
- [arc_unpacker, `bbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/kcap_group/bbm_image_decoder.cc)
