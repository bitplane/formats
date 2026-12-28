---
id: c64-super-hires-fli-editor-shf-xl
name: "C64 Super Hires FLI Editor / SHF-XL"
also_known_as: []
kinds: ["raster"]
extensions: ["shf", "shx"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the disk with version 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["shfXLEdit"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# C64 Super Hires FLI Editor / SHF-XL

A detailed picture for the Commodore 64. Its colours change on every line, and movable objects (sprites) add more.

## How to recognise it

There is no signature. The extension is `.shf` or `.shx`.

## Versions and variants

| Extension | Program | Size | Picture |
|---|---|---|---|
| `.shf` | Super Hires FLI Editor | packed | 96 × 167 |
| `.shf` | Super Hires FLI Editor | 15,874 bytes | 208 × 167 |
| `.shx` | SHF-XL Edit | packed | 144 × 168 |
| `.shx` | SHF-XL Edit | 15,362 bytes | 144 × 168 |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed, one decoder each |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeShf` and `DecodeShx`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of the plain files, with the sprite numbers

## Samples

- [dexvert samples: shfXLEdit](https://sembiance.com/fileFormatSamples/image/shfXLEdit/)

## Original software

- [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest) (Crest, 1996): a disk image with `SHF-EDITOR V1.0`
- [SHF-XL 1.0](https://archive.org/details/d64_SHF-XL_v1.0_1997_Crest) (Crest, 1997): a disk image
- [Super Hires FLI Editor 1.0](https://archive.org/details/d64_Super_Hires_FLI_Editor_v1.0_19xx_CP_Verlag) (published by CP Verlag): a disk image
- [Page in the Commodore 64 Scene Database](https://csdb.dk/release/?id=12668) (not checked: the site refuses automated readers)

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [Super Hires Interlace FLI Editor](../c/c64-super-hires-interlace-fli-editor.md): two such pictures shown in turn

## Technical specification

The picture is drawn with one bit for each pixel. Every group of 8 pixels has two colours of its own on each line, and sprites with one bit for each pixel lie over it. A set bit of a sprite wins over the bitmap. In a colour byte the high half is for the set bits and the low half for the clear bits.

### `.shf`, plain, 15,874 bytes

The file is loaded to `$4000` to `$7DFF`. Offsets count from the start of the file.

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 40` |
| 2 | `$4000` | eight sets of colours, 1,024 bytes apart, one for each line of a row of squares |
| 1,002 | `$43E8` | colour of the upper sprites |
| 1,003 | `$43E9` | colour of the lower sprites |
| 1,018 + 1,024 × n | `$43F8` + `$400` × n | the eight sprite numbers for set n |
| 8,194 | `$6000` | bitmap, 8 bytes for each square |

Sprite number n takes the 64 bytes at `$4000` + 64 × n, 21 rows of 3 bytes and one more byte. So the sprites lie in the parts of the bitmap and the colours that the picture doesn't use. RECOIL doesn't read the numbers from the file but has them as a table, and the C64 format list gives the same ones, in hexadecimal:

| Set | Upper sprites | Lower sprites |
|---|---|---|
| 0 | 80 84 85 89 | 8A 8E 8F 93 |
| 1 | 94 98 99 9D | 9E A2 A3 A7 |
| 2 | A8 AC AD B1 | B2 B6 B7 BB |
| 3 | BC C0 C1 C5 | C6 CA CB CF |
| 4 | D0 D4 D5 D9 | DA DE DF E3 |
| 5 | E4 E8 E9 EA | EB EC ED EE |
| 6 | EF F0 F1 F2 | F3 F4 F5 F6 |
| 7 | F7 1E 2E 3E | 4E 5E 6E 7E |

For line y of the picture RECOIL takes set y modulo 8 and sprite row y modulo 21. The bitmap and its colours are taken from line y + 1, and from column 14 on. Four sprites next to each other cover the first 96 pixels.

### `.shf`, packed

The third byte of the file is the mark. The data after it is read forwards: the mark is followed by a count, where 0 means 256, and the byte to repeat; other bytes stand for themselves. Unpacked there are 8,170 bytes for a picture of 96 × 167 pixels, 12 bytes for each line:

| Place | Content |
|---|---|
| 0 | upper sprites |
| 2,048 | lower sprites |
| 4,096 | bitmap |
| 6,144 | two colours for each group of 8 pixels |
| 8,168 | colour of both layers of sprites |

### `.shx`, plain, 15,362 bytes

The file is loaded to `$4000` to `$7BFF`. The eight sets of colours and the bitmap have the same places as in `.shf`; the picture begins at column 11. There is one layer of six sprites, whose colour is at offset 1,003 (`$43E9`). The sprites lie in the bitmap area, as above. Their numbers in the C64 format list:

| Set | Sprites |
|---|---|
| 0 | 80 84 85 89 8A 8E |
| 1 | 8F 93 94 98 99 9D |
| 2 | 9E A2 A3 A7 A8 AC |
| 3 | AD B1 B2 B6 B7 BB |
| 4 | BC C0 C1 C5 C6 CA |
| 5 | CB CF D0 D4 D5 D9 |
| 6 | DA DE DF E3 E4 E8 |
| 7 | E9 EA EB EC ED EE |

RECOIL works the same numbers out and uses each set one line later than the colours.

### `.shx`, packed

The last byte of the file is the mark. The data is read from the byte before it towards the start, so that the byte to repeat, the count (0 means 256) and the mark follow each other in the file, and the picture is written from its end as well. Unpacked there are 9,168 bytes for 144 × 168 pixels, 18 bytes for each line: the sprites at 0, their colour at 3,025, the bitmap at 3,072 and the colours at 6,144.

## Open questions and notes

- The C64 format list gives `$7F3F` as the end of the `.shx` file; RECOIL only takes files that end at `$7BFF`. The list calls the packed kind unknown; what is above comes from RECOIL.

## Sources

- Date, as a limit: [Krestology Tools](https://archive.org/details/d64_Krestology_Tools_1996_Crest), 1996 by its title
- Contents of the Krestology Tools disk: `DEMOS.SB-info/CBMDirs.txt` in the [Scenebase collection](https://archive.org/details/scenebase-complete_202508)
- [recoil: `recoil.fu` line 12142](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12142)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
