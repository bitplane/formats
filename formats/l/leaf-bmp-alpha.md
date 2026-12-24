---
id: leaf-bmp-alpha
name: "Leaf BMP with alpha plane"
also_known_as: []
kinds: ["raster"]
extensions: ["bmp"]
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

# Leaf BMP with alpha plane

A BMP file that also holds a place on the screen and, for pictures of 256 colours, a plane of alpha values. It comes from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. Ordinary programs show it without the alpha. The maker published the source of a game that reads it, under the GNU General Public License.

## How to recognise it

A BMP file in which the u16 at offset 6 isn't 0. In an ordinary BMP this field is unused and 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [leaflegacy](https://github.com/blitzmikyu/leaflegacy) | plays the games again and reads the picture with its alpha and its place |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The maker's own source, `Bmp.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/ToHeart2/my_inc2/Bmp.cpp) (in Japanese): `BMP_LoadBMP_X2X` and the functions around it
- [leaflegacy, `bmp.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/bmp.rs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the ordinary file
- [Leaf BJR picture](../l/leaf-bjr.md): another changed BMP from the same source

## Technical specification

The file is a [BMP](../b/bmp.md) without compression. These fields differ, when the first of them isn't 0:

| Offset | Size | Meaning in this kind |
|---|---|---|
| 6 | 2 | not 0: the other fields are used |
| 38 | 2 | left edge on the screen |
| 40 | 2 | full width of the picture's place |
| 42 | 2 | top edge |
| 44 | 2 | full height |

In an ordinary BMP the bytes from 38 to 45 are the pixels for each metre. The maker's program takes the values 0 and 2,834 across as that, and doesn't use the place then.

With 8 bits for each pixel a second plane follows the pixels, with the same size and the same row length. It holds one alpha value for each pixel. In the maker's program its rows have the same order as those of the colours. leaflegacy takes its top row first in every case.

## Open questions and notes

- leaflegacy treats colour 0 of 256-colour pictures as transparent.

## Sources

- Date: no source
- [The maker's own source, `Bmp.cpp`](https://github.com/jeeb/aquaplus-sources/blob/a791523b087ae5388bba029509df69ed528bbb51/ToHeart2/my_inc2/Bmp.cpp)
- [leaflegacy, `bmp.rs`](https://github.com/blitzmikyu/leaflegacy/blob/750c2baf133b76d6262796ae0a3272c6c7623f4f/crates/leaflegacy-formats/src/bmp.rs)
