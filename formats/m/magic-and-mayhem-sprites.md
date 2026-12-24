---
id: magic-and-mayhem-sprites
name: "Magic & Mayhem sprites"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Mythos Games"]
first_released: "<=1998"
date_basis: "sourced limit: Wikipedia, date of the game"
registry_ids:
  just_solve: "Magic_&_Mayhem_sprites_file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# Magic & Mayhem sprites

The sprites of the game Magic & Mayhem: creatures, landscape tiles and parts of the screen. A file holds a set of pictures with 256 colours, each with a centre point, and see-through pixels are left out.

## How to recognise it

The file starts with `SPR` and a zero byte. The next 4 bytes are the size of the file, with the low byte first.

## Versions and variants

- **Version 4:** the usual one, for creatures and landscape.
- **Version 2:** some pictures of the user interface, such as `LOGO.spr`.
- **Without a palette:** some files have none. The Python program below takes their pixels as 16-bit colours, the C code shows grey.

Fonts of the game are in files that begin with `SFT`. The Python program can read those as well.

## What opens it

| Program | What it does |
|---|---|
| [MMSprite](https://github.com/sapphire-bt/MMSprite) | shows and converts the sprites, in Python and in a web browser |
| [mm_map_tools](https://github.com/kolen/mm_map_tools) | a library in Rust for the game's maps that reads version 4 sprites |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fmt_spr.c](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/c/fmt_spr.c), code from Nikita Sadkov's Sprite and Archive Utility that reads and writes the format
- [base_classes.py](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/py/base_classes.py) and [mm_files.py](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/py/mm_files.py), the Python version in MMSprite
- [formats.md](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/formats.md), notes on the game's other files, in MMSprite
- [sprites.rs](https://github.com/kolen/mm_map_tools/blob/b110b2fb41df401b80b3143ddcf53eb2751566cf/mm_file_formats/src/sprites.rs), the reader in Rust
- [Kaitai description](https://gist.github.com/kolen/2ece70493ba5d9510db01823bb6ac78e)
- [archiveteam wiki](http://fileformats.archiveteam.org/wiki/Magic_%26_Mayhem_sprites_file)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long with the low byte first, unless noted. All readers go back to the work of one person, Nikita Sadkov.

**File**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `SPR` and a zero byte |
| 4 | 4 | size of the file |
| 8 | 4 | version, 2 or 4 |
| 12 | 4 | number of pictures |
| 16 | 4 | number of palettes |
| 20 | 4 | not known, mostly 0; probably missing in version 2 |
| 24 | 768 for each | palettes: 256 colours, red, green, blue, one byte each |
| after them | 4 for each | where each picture starts, counted from the end of this table |

In version 2 the table and the pictures start 4 bytes earlier. The C and the Python code both read the palettes from offset 24 all the same, though they would then overlap the table.

**Picture**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | size of the picture's data |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | centre, x, signed |
| 16 | 4 | centre, y, signed |
| 20 | 8 | name |
| 28 | 4 | number of the palette |
| 32 | 8 | offsets of two tables at the end of the picture; the Python code expects these two numbers only in versions above 2 |
| 40 | 8 for each row | offset of the row's runs, then offset of its pixels, both from the start of the picture |

**Rows.** The top row is first. The runs are bytes that count see-through pixels and solid pixels in turn, starting with the see-through ones, until the row is full. The solid pixels are one byte each, a number in the palette, and stand one after another at the second offset.

## Open questions and notes

- The archiveteam wiki says that the runs begin with solid pixels, and leaves the version number out of the header. The code of all readers does it as described here.
- Some pictures have two tables of about 80 bytes at the end. Their use is not known.
- The Rust reader and the Kaitai description have no special case for version 2.

## Sources

- Date, developer and platform: [Wikipedia: Magic & Mayhem](https://en.wikipedia.org/wiki/Magic_%26_Mayhem)
- [fmt_spr.c](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/c/fmt_spr.c)
- [base_classes.py](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/py/base_classes.py)
- [mm_files.py](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/py/mm_files.py)
- [formats.md](https://github.com/sapphire-bt/MMSprite/blob/4535f7987d546e58f084ccb84bb3b0a9f5c9a119/formats.md)
- [sprites.rs](https://github.com/kolen/mm_map_tools/blob/b110b2fb41df401b80b3143ddcf53eb2751566cf/mm_file_formats/src/sprites.rs)
- [Kaitai description](https://gist.github.com/kolen/2ece70493ba5d9510db01823bb6ac78e)
- [archiveteam wiki](http://fileformats.archiveteam.org/wiki/Magic_%26_Mayhem_sprites_file)
