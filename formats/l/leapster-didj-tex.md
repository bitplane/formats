---
id: leapster-didj-tex
name: "Leapster Didj texture"
also_known_as: ["Didj .tex"]
kinds: ["texture"]
extensions: ["tex", "texs"]
mime_types: ["image/x-didj-texture"]
platforms: ["LeapFrog Didj"]
developers: []
first_released: "2008"
date_basis: "sourced limit: the year of the console"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["developer", "date", "original software"]
---

# Leapster Didj texture

Textures from games for the Didj, a hand-held console for children that LeapFrog sold from August 2008.

## How to recognise it

`03 00 00 00`, and `01 00 00 00` at offset 28. In a `.tex` file the number at offset 32 plus 36 is the length of the file.

## Versions and variants

A `.texs` file is several `.tex` files, one after the other.

## What opens it

| Program | What it does |
|---|---|
| [rom-properties](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/DidjTex.cpp) | shows the picture and its details in the file manager. From a `.texs` file it shows the first only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rom-properties: `didj_tex_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/didj_tex_structs.h), the header, worked out from files

## Samples

- [Test files of rom-properties](https://github.com/GerbilSoft/rom-properties/tree/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/libromdata/tests/img/ImageDecoder_data/DidjTex)

## Original software

The textures belong to games for the console. That these items hold any was not checked:

- [LeapFrog Didj file collection](https://archive.org/details/didj-roms): most of the games, a copy of the console's system, and papers of LeapFrog's own that it did not publish
- [LeapFrog Didj Base source code](https://archive.org/details/lightningcore): part of the source of the console's system, from late 2007, with several of its libraries. LeapFrog did not publish it
- [LeapFrog Connect](https://archive.org/details/leap-frog-connect-didj-installer) (5,813,576 bytes): the program that puts games on the console

## Related formats

None known.

## Technical specification

From rom-properties. All numbers in the header have four bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | always 3 |
| 4 | width to show |
| 8 | height to show |
| 12 | width of the stored picture, usually a power of two |
| 16 | height of the stored picture |
| 20 | length of the data after unpacking, with the palette |
| 24 | pixel format |
| 28 | always 1, perhaps the number of pictures |
| 32 | length of the packed data |
| 36 | packed data, zlib |

The stored picture is meant to be scaled to the size to show.

| Format | Pixels |
|---|---|
| 1 | 16 bits: 5 red, 6 green, 5 blue |
| 3 | 16 bits: 4 each of red, green, blue, alpha |
| 4 | 8 bits, palette of 256 colours as in format 1 |
| 6 | 8 bits, palette as in format 3 |
| 7 | 4 bits, palette of 16 colours as in format 1 |
| 9 | 4 bits, palette as in format 3 |

The channels are given from the highest bits to the lowest. Colours have two bytes, the low byte first. The palette comes before the pixels. Rows run from the top, without padding. With 4 bits the high half of a byte is the left pixel.

## Open questions and notes

- The MIME type is rom-properties' own.
- What formats 2, 5 and 8 are is not known.

## Sources

- [rom-properties: `DidjTex.cpp`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/DidjTex.cpp)
- [rom-properties: `didj_tex_structs.h`](https://github.com/GerbilSoft/rom-properties/blob/238f54b984ccf4128ee83c81f7a99be1a9b98a22/src/librptexture/fileformat/didj_tex_structs.h)
- Date limit: [Wikipedia, Didj](https://en.wikipedia.org/wiki/Didj)
