---
id: lemmings-2-graphics
name: "Lemmings 2 graphics"
also_known_as: ["L2VG", "L2SS", "GSCM"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container", "animation"]
extensions: ["dat", "iff", "anm"]
mime_types: []
platforms: ["DOS"]
developers: ["DMA Design"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Lemmings 2 graphics

Pictures of Lemmings 2: The Tribes for DOS. The scenery of each tribe is a file with named sections, like IFF. The screens are bare pixels without any header, and the opening film has a layout of its own. Most files are packed.

## How to recognise it

A packed file starts with `GSCM`. An unpacked file with sections starts with `FORM`, a length and `L2VG`. Screens have no mark; most of them are 64,000 bytes long when unpacked.

## Versions and variants

| Kind | Content | Source |
|---|---|---|
| `FORM` … `L2VG`, `.dat` | scenery of a tribe: colours, tiles, moving things | [GuyPerfect's document](https://camanis.net/lemmings/files/docs/lemmings_2_file_formats_guyperfect.html) |
| `FORM` … `L2VG`, `.iff` | sprites, colours and texts of the menus | [geoo's document](https://camanis.net/lemmings/files/docs/lemmings_2_sprite_file_format_l2ss.txt) |
| bare screens | 320 × 200 pixels, or a sheet of letters or pointers | [geoo's document](https://www.camanis.net/lemmings/files/docs/lemmings_2_bitmap_file_format_l2bitmap.txt) |
| `ARK.ANM` | film with 100 pictures | [re-lemmings2](https://github.com/VorticonCmdr/re-lemmings2/blob/24bac12bc1261e8bc85a9568b9426f5136772d3a/docs/lemmings_2_anm_format_notes.md) |

## What opens it

| Program | What it does |
|---|---|
| [re-lemmings2](https://github.com/VorticonCmdr/re-lemmings2) | a rebuild for the web browser with notes on the formats. It was written with an AI helper: the repository has a file `CLAUDE.md` and all its commits are marked |
| geoo's converters | C++ programs that save the sprites and screens as TGA; their source is linked in geoo's documents |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Lemmings 2 file formats](https://camanis.net/lemmings/files/docs/lemmings_2_file_formats_guyperfect.html), by GuyPerfect: packing, sections, tiles and sprites
- [L2SS format](https://camanis.net/lemmings/files/docs/lemmings_2_sprite_file_format_l2ss.txt), by geoo: sprites and the differences in `.iff` files
- [Bitmap files](https://www.camanis.net/lemmings/files/docs/lemmings_2_bitmap_file_format_l2bitmap.txt), by geoo: which screen has which size and colours
- [Notes on `ARK.ANM`](https://github.com/VorticonCmdr/re-lemmings2/blob/24bac12bc1261e8bc85a9568b9426f5136772d3a/docs/lemmings_2_anm_format_notes.md) in re-lemmings2

## Samples

- [Lemmings 2: The Tribes](https://archive.org/details/LEMMING2): `LEMMING2.zip` has the film `L2/ARK.ANM`, sprites in `L2/FRONTEND/GFXIFFS` and `L2/INTRODAT/GFXIFFS` (`.IFF`), and screens in `L2/FRONTEND/SCREENS` and `L2/INTRODAT/BCKGRNDS` (`.DAT`)

## Original software

- [Lemmings 2: The Tribes](https://archive.org/details/LEMMING2) (Psygnosis, 1993, DOS)
- [Lemmings 2: The Tribes, demo](https://archive.org/details/Lemmings2TheTribesDemo) (DOS)
- [Lemmings 2: The Tribes, disk images](https://archive.org/details/000066-Lemmings2TheTribes) (DOS), and [a second set](https://archive.org/details/001208-Lemmings2TheTribes)

None of them was opened for this page.

## Related formats

- [Lemmings graphics set (VGAGR and GROUND)](../l/lemmings-graphics-set.md): the first game

## Technical specification

Numbers have the low byte first, except the lengths of the `FORM` and of its sections.

### Packing

`GSCM`, the unpacked length in 4 bytes, then blocks:

| Size | Meaning |
|---|---|
| 1 | 0xFF in the last block |
| 2 | n, the number of new symbols |
| n | the symbols |
| n | the first half of each |
| n | the second half of each |
| 2 | number of data bytes |
| … | data |

There are 256 symbols. At the start of a block each stands for its own byte. The list then gives symbols a new meaning, in order: the first half followed by the second half, each as it is at that moment. Then each data byte is replaced by what its symbol means.

### Sections

`FORM`, a 4-byte length with the high byte first, `L2VG`. Each section has a name of 4 letters and a 4-byte length, also with the high byte first.

| Section | Content |
|---|---|
| `L2CL` | a 2-byte 1, then 128 colours: red, green, blue from 0 to 63 |
| `L2BL` | 2-byte count, then tiles of 16 × 8 pixels, 128 bytes each |
| `L2SS` | sprites |
| `L2SF`, `L2SA`, `L2SI` | places of the sprites, animations, list of the animations |
| `L2PD`, `L2PI` | in `.iff`: colour lists with a 2-byte length in front, and where each starts |

In a tile the pixels are stored by columns modulo 4: first all pixels with x = 0, 4, 8, 12 of every row, then x = 1, 5, 9, 13 and so on.

### Sprites (`L2SS`)

A 2-byte count, then for each sprite: 2 bytes for the length of the rest, 2 for the width, 2 for the height, and four 2-byte places of the four layers. In the scenery files a place counts from the first sprite, without the 2-byte lengths, so 2 has to be added for each sprite up to and including this one. In `.iff` files it counts from the sprite itself.

Layer k has the pixels with x = 4m + k. Drawing starts at the top left. Each control byte is split into two halves, the high one first. In each half the top bit says what to do and the low three bits how many: 0 copies that many bytes, 1 skips that many pixels. When the low half is 0 the next row begins. A high half of 0xF at the start of a row ends the layer. Pixels that are never set are clear.

### Screens

One byte for each pixel, with no size and no colours in the file. First come the pixels with x = 0, 4, 8 … of all rows, then x = 1, 5, 9 …, then the other two groups. The colours are in one of the `.iff` files; geoo's list says which. `font.dat` has 102 letters of 16 × 11 pixels, `pointer.dat` 18 pointers of 16 × 16, and `panel.dat` pieces of several sizes. In the last two 0x80 has to be taken away from each pixel.

### `ARK.ANM`

768 bytes of colours from 0 to 63, then one full picture and 99 changes. Each has four streams, for the pixels with x modulo 4 = 0, 1, 2 and 3. A stream ends after 16,000 bytes of output, which are 200 rows of 80 bytes.

| Bytes | Meaning |
|---|---|
| `00` n v | v is repeated n times |
| `01`–`7F` | that many bytes follow |
| `81`–`FF` | n − 128 bytes stay as they were |
| `80` and 2 bytes w | w below 0x8000: w bytes stay; below 0xC000: w − 0x8000 bytes follow; from 0xC000: the next byte is repeated w − 0xC000 times |

In the first picture the bytes that stay are 0.

## Open questions and notes

- geoo's document spells the signature `GCSM`; GuyPerfect's document and re-lemmings2 have `GSCM`.
- geoo's table does not explain some control bytes of the sprites and notes that the game never uses them. The rule by halves is from GuyPerfect.
- The layout of `ARK.ANM` is only in re-lemmings2, whose notes were made with an AI helper from the game's program.

## Sources

- <https://en.wikipedia.org/wiki/Lemmings_2:_The_Tribes>: year of the game
- [Lemmings 2 file formats](https://camanis.net/lemmings/files/docs/lemmings_2_file_formats_guyperfect.html)
- [L2SS format](https://camanis.net/lemmings/files/docs/lemmings_2_sprite_file_format_l2ss.txt)
- [Bitmap files](https://www.camanis.net/lemmings/files/docs/lemmings_2_bitmap_file_format_l2bitmap.txt)
- [Notes on `ARK.ANM`](https://github.com/VorticonCmdr/re-lemmings2/blob/24bac12bc1261e8bc85a9568b9426f5136772d3a/docs/lemmings_2_anm_format_notes.md)
