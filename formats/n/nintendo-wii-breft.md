---
id: nintendo-wii-breft
name: "BREFT effect textures (Wii)"
also_known_as: ["REFT"]
kinds: ["texture"]
extensions: ["breft"]
mime_types: []
platforms: ["Wii"]
developers: ["Nintendo"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game Mario Kart Wii"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# BREFT effect textures (Wii)

The textures for particle effects in Wii games such as Mario Kart Wii and New Super Mario Bros. Wii. One file holds many pictures with names. The effects themselves are in a `.breff` file, which calls the textures by their names.

## How to recognise it

The file starts with `REFT` and `FE FF`. `REFT` stands again at offset 16.

## Versions and variants

Version 9 is used in Mario Kart Wii and version 11 in New Super Mario Bros. Wii.

## What opens it

| Program | What it does |
|---|---|
| [BrawlCrate](https://github.com/BrawlCrate/BrawlCrate) | shows, takes out and replaces the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`REFT.cs`](https://github.com/BrawlCrate/BrawlCrate/blob/114687fa6f81eeea074bebe34cb8e092e9aaeb99/BrawlLib/SSBB/Types/REFT.cs), BrawlCrate
- [`breft.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4r/breft.ksy), Wii-Kaitai: a description of the layout
- [BREFF and BREFT](http://wiki.tockdom.com/wiki/BREFF_and_BREFT_(File_Format)), Custom Mario Kart Wiiki (not checked: the site refuses automated readers)
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)

## Samples

None recorded yet.

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [New Super Mario Bros. Wii](https://archive.org/details/new-super-mario-bros-wii_202509) (Nintendo, 2009, Wii), American
- [New Super Mario Bros. Wii](https://archive.org/details/smnp-01_202510) (Nintendo, Wii), European
- [Full Revolution SDK](https://archive.org/details/rvl_sdk): the development kit for the Wii, with the library NW4R. Nintendo did not publish it

None of them was opened for this page.

## Related formats

- [Nintendo Wii BREFF](../n/nintendo-wii-breff.md): the effects that use these textures
- [Nintendo Wii BRRES and TEX0](../n/nintendo-wii-brres.md): the archive for the textures of models
- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): has the same kinds of pixels

## Technical specification

From the two sources. Numbers are big-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `REFT` |
| 4 | 2 | `FE FF`, the byte order |
| 6 | 2 | version |
| 8 | 4 | length of the file |
| 12 | 2 | length of this header, 16 |
| 14 | 2 | number of sections, 1 |
| 16 | 4 | `REFT` |
| 20 | 4 | length of the rest of the file, counted from offset 24 |
| 24 | 4 | place of the table, counted from offset 24 |
| 28 | 8 | zero |
| 36 | 2 | length of the name, with its zero byte |
| 38 | 2 | zero |
| 40 | | a name |

The table:

| Size | Contents |
|---|---|
| 4 | length of the table |
| 2 | number of pictures |
| 2 | zero |
| | for each picture: length of the name with its zero byte (2 bytes), the name, place of the picture counted from the start of the table (4), its length (4) |

A picture has a header of 32 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | zero |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | length of the pixels with all smaller sizes |
| 12 | 1 | pixel format |
| 13 | 1 | palette format: 0 IA8, 1 RGB565, 2 RGB5A3 |
| 14 | 2 | number of colours in the palette |
| 16 | 4 | length of the palette |
| 20 | 1 | number of smaller sizes (mipmaps) |
| 21 | 1 | filter for making it smaller |
| 22 | 1 | filter for making it larger |
| 23 | 1 | reserved |
| 24 | 4 | shift in the choice of the size (float) |
| 28 | 4 | reserved |

The pixels follow, then the palette. The pixel formats are 0 I4, 1 I8, 2 IA4, 3 IA8, 4 RGB565, 5 RGB5A3, 6 RGBA8, 8 CI4, 9 CI8, 10 CI14 and 14 CMPR. They are the formats of the graphics chip, in tiles, as in a [TPL file](../n/nintendo-wii-tpl.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Mario_Kart_Wii)
- [`REFT.cs`](https://github.com/BrawlCrate/BrawlCrate/blob/114687fa6f81eeea074bebe34cb8e092e9aaeb99/BrawlLib/SSBB/Types/REFT.cs)
- [`breft.ksy`](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4r/breft.ksy)
- [BREFF and BREFT](http://wiki.tockdom.com/wiki/BREFF_and_BREFT_(File_Format))
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)
