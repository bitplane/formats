---
id: gfxboot-font
name: "gfxboot font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Linux", "x86 boot loaders"]
developers: ["SUSE"]
first_released: "<=2008"
date_basis: "sourced limit: the font tool is in the [first version of the repository](https://github.com/openSUSE/gfxboot/commits/f51d4c4477608df64ed541d87c75b1baf353d917/gfxboot-font.c) of 2008-04-08"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# gfxboot font

gfxboot draws the graphical menu that openSUSE shows when a computer starts. Its fonts are made from TrueType and other fonts with the tool `gfxboot-font`. Each character is a small picture with 14 levels of grey, packed to save space, because the font has to be loaded before any operating system runs.

## How to recognise it

The first four bytes are

- `06 8E 82 D2` for version 1
- `23 91 2A A4` for version 2

## Versions and variants

- **Version 1** is from gfxboot, for syslinux and the old GRUB.
- **Version 2** is from gfxboot2. It has a longer header and can mark a font as having one width for all characters. The characters are stored in the same way.

## What opens it

| Program | What it does |
|---|---|
| [gfxboot-font](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/gfxboot-font.c) (C) | makes version 1 from other fonts, lists its characters |
| [gfxboot](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/bincode.asm) (x86 assembler) | draws version 1 |
| [gfxboot-font of gfxboot2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot-font.c) (C) | the same for version 2 |
| [gfxboot2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot_font.c) (C) | draws version 2 and small PSF fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of gfxboot](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/README.md)
- [Source of the font tool, version 1](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/gfxboot-font.c)
- [Source of the font tool, version 2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot-font.c)
- [Source of the drawing code of gfxboot2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot_draw.c)

## Samples

- `.fnt` files in the folder `files` of the [gfxboot2 repository](https://github.com/wfeldt/gfxboot2/tree/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/files)

## Original software

[gfxboot](https://github.com/openSUSE/gfxboot) and [gfxboot2](https://github.com/wfeldt/gfxboot2).

## Related formats

- [GRUB theme](../g/grub-theme.md), another menu before the system starts
- [PC Screen Font (PSF)](../p/pc-screen-font.md), the other font that gfxboot2 reads. It takes only those of version 2 up to 8 pixels wide

## Technical specification

Numbers have the low byte first. Bits are taken from the lowest bit of each byte upwards.

**Header of version 1** (11 bytes)

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | number of characters |
| 8 | 1 | height |
| 9 | 1 | baseline, as rows from the bottom |
| 10 | 1 | distance of two lines. The tool uses the height plus 2 unless told otherwise |

**Header of version 2** (16 bytes)

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | mark |
| 4 | 1 | width of all characters, or 0 if they differ |
| 5 | 2 | not used |
| 7 | 1 | width of the widest picture |
| 8 | 1 | height of the highest picture |
| 9 | 1 | height |
| 10 | 1 | distance of two lines |
| 11 | 1 | baseline, signed |
| 12 | 4 | number of characters |

**List of characters.** It follows directly, with 5 bytes for each. The lowest 21 bits are the Unicode number, the 19 bits above it the place of the data, counted from the start of the file. The list is sorted by the Unicode number.

**Data of a character.** This is one stream of bits. Each character starts at a new byte.

| Bits | Contents |
|---|---|
| 2 | kind: 0 black and white, 1 grey |
| 3 | n − 1 |
| n | width of the picture |
| n | height of the picture |
| n | distance from the left, signed |
| n | distance of the lowest row from the baseline, signed |
| n | step to the next character, signed |

The pixels follow, row by row from the top. The first row of the picture is `height − baseline − distance from the baseline − height of the picture` rows below the top of the line.

- **Kind 0:** one bit for a pixel, 1 is set.
- **Kind 1:** four bits for a pixel. 0 is background and 13 full colour, with even steps between them. 14 is a run of background and 15 a run of full colour. After these come 3 bits with the length less 3, so a run has 3 to 10 pixels. Runs go on over the end of a row.

## Open questions and notes

- The font tool for version 1 writes kind 0 for characters in which each pixel is either background or full colour. The tool for version 2 always writes kind 1, and the drawing code of gfxboot2 leaves out characters of kind 0.
- The place of the data has 19 bits, so the data of a font can't start later than 512 KB into the file.

## Sources

- [README of gfxboot](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/README.md)
- [Source of the font tool, version 1](https://github.com/openSUSE/gfxboot/blob/f51d4c4477608df64ed541d87c75b1baf353d917/gfxboot-font.c)
- [Source of the font tool, version 2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot-font.c)
- [Source of the drawing code of gfxboot2](https://github.com/wfeldt/gfxboot2/blob/17fd71e1f47e2a5ffc6c387f7f509504f7d151aa/gfxboot_draw.c)
