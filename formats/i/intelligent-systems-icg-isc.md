---
id: intelligent-systems-icg-isc
name: "Intelligent Systems graphics (ICG, ICL, ISC, ACG, ACL, ASC, AOB)"
also_known_as: ["IS-ICG", "IS-ISC", "IS-ACG", "IS-ASC"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["icg", "icl", "isc", "acg", "acl", "asc", "aob"]
mime_types: []
platforms: ["Game Boy Advance", "Nintendo DS", "Windows"]
developers: ["Intelligent Systems"]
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
needs: ["date", "samples", "second reader"]
---

# Intelligent Systems graphics (ICG, ICL, ISC, ACG, ACL, ASC, AOB)

Work files of the graphics editors that Intelligent Systems made for the Game Boy Advance and the Nintendo DS. One file holds tiles, one the colours, one the tile map and one the sprites.

## How to recognise it

There is no mark at the start, because the picture data come first. Behind them follows a row of blocks that ends in `END ` with the length 0. The block `VER ` holds a text such as `IS-ICG01` or `IS-ACG03`.

## Versions and variants

| Extension | Contents |
|---|---|
| `.acg`, `.icg` | tiles, for the Game Boy Advance and the Nintendo DS |
| `.acl`, `.icl` | colours |
| `.asc`, `.isc` | tile map |
| `.aob` | sprites made of parts, and their animations |

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/intsys.c) (Windows, C) | opens them. It writes tiles, colours and maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None beyond the source of NitroPaint.

## Samples

None recorded yet.

## Original software

- [Intelligent Systems development kit](https://archive.org/details/nintendo-game-machines-intelligent-systems-development-kit-2001-5-2), 2 May 2001, for Windows; the disc for makers of Game Boy Color and Game Boy Advance games. The description names the graphics editor IS-AGB-CHARACTER

It was not opened for this page. Which of the endings this version writes isn't known.

## Related formats

- [NITRO-CHARACTER files (NCG, NCL, NSC, NCE)](../n/nintendo-ds-nccg.md): work files of Nintendo's own editor

## Technical specification

Numbers have the low byte first. A block behind the picture data has a mark (4 bytes), the length of its data (4) and the data.

**Tiles.** First the tiles of 8×8 pixels with 4 or 8 bits, then 1 byte for each tile. Its low 4 bits are the palette. In `.acg` files the bit 0x20 means that the tile is in use, and 0x10 stands for 8 bits. Blocks: `LINK` (name of the colour file), `CMNT` (comment), `MODE`, `SIZE` (width and height in tiles, 2 bytes each), `VER `, `END `. In `MODE` an `.acg` has 1 for 4 bits and 2 or 3 for 8 bits, an `.icg` has 7 for 4 bits, 6 for 8 bits, and 8 for 8 bits with more than one palette.

**Colours.** NitroPaint reads the colours of 2 bytes from the start of the file.

**Tile map.** First the entries: 2 bytes each, or 1 byte in maps that can be turned and scaled. They are stored in squares of 32×32 tiles. Blocks: `CLRF`, `LINK`, `CMNT`, `CLRC` (number of the empty tile, 2 bytes), `MODE`, `SIZE` (only `.isc`), `VER `, `END `. In an `.asc` the three bytes of `MODE` are width, height and a mark for maps that can be turned. In an `.isc` the first byte is this mark.

**Sprites.** An `.aob` has only blocks. `AGB ` starts with the number of sprites (1 byte). For each follows a number (2 bytes). If its highest bit is set, the rest counts turnings of 6 bytes each: angle in degrees, stretching left to right and top to bottom (2 bytes each, the last two with 8 bits after the point). They stand before the sprite that they belong to. Otherwise it counts parts of 6 bytes each, in the form that the console itself uses. `ANIM` has the number of animations (1 byte), and for each x and y (2 bytes each), the number of steps (1 byte), and for each step the sprite and its duration (2 bytes each). `2DM ` tells how the tiles are arranged in memory. Other marks: `ACHR`, `OBJ `, `GRP `, `CMNT`, `ANMC`, `CCAM`, `LINK`.

## Open questions and notes

- Still to find: name of the original programs

## Sources

- Date: no source
- [NitroPaint: `intsys.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/format/intsys.h)
- [NitroPaint: `NitroCharacter.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCharacter.c)
- [NitroPaint: `NitroScreen.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroScreen.c)
- [NitroPaint: `NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [NitroPaint: `README.md`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/README.md): list of formats
