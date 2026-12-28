---
id: magic-pockets-graphics
name: "Magic Pockets graphics"
also_known_as: ["PIP", "HUF", "Magic Pockets PAK"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pak", "pip", "huf"]
mime_types: []
platforms: ["DOS"]
developers: ["The Bitmap Brothers"]
first_released: "<=1992"
date_basis: "sourced limit: the files of the demonstration"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date"]
---

# Magic Pockets graphics

The graphics of the DOS version of Magic Pockets, a platform game by The Bitmap Brothers. There are three kinds of file: `.PAK` with the figures and the pieces of the levels, `.PIP` with full screens, and `.HUF` with the logo at the start. All have 16 colours.

## How to recognise it

- `.PAK` and `.PIP` start with the letters `RNC` and a byte 01, the sign of the RNC ProPack packer. Many games use that packer, so go by the name and by the unpacked size.
- `.HUF` files are inside the program that shows the logo. They have no signature.

## Versions and variants

| Files | Pictures | Clear parts |
|---|---|---|
| `bitkid.pak`, `ape.pak`, `nasty1` to `nasty4` | 60 of 32 × 32 | mask |
| `special1` to `special4`, `kidx1` to `kidx4` | 20 of 32 × 32 | mask |
| `extras.pak` | 240 of 16 × 16 | mask |
| `extrax1` to `extrax4` | 80 of 16 × 16 | mask |
| `blocks1` to `blocks4` | 120 of 32 × 16, the pieces of the levels | none |
| `.pip` | one screen, a [DEGAS Elite picture](../d/degas-image.md) | none |
| `LOGO1.HUF` | one screen of 320 × 200 | none |
| `LOGO2_4.HUF`, `LOGO3.HUF` | the logo for other graphics cards; the layout isn't known | |

## What opens it

| Program | What it does |
|---|---|
| [re-magicpockets](https://github.com/VorticonCmdr/re-magicpockets) (a remake for the browser, made with the help of AI: its commits name Claude as co-author) | reads all of these except the last two |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Magic Pockets Sprite Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Sprite_Format), [Tileset Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Tileset_Format) and [Logo Image Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Logo_Image_Format), written by the maker of re-magicpockets. [Image Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Image_Format) has the same text as the logo page
- re-magicpockets' notes on [`.pak`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/pak.md), [`.pip`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/pip.md) and the [RNC packing](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/rnc.md)
- Source: re-magicpockets' [`pak.js`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/web/core/pak.js) and [`palette.js`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/web/core/palette.js)

## Samples

- 7 `.PAK` files and 1 `.PIP` in the folder `DATA` of `mpdemo.zip`, the [demonstration for DOS](https://archive.org/details/MagicPocketsDemo)

## Original software

Magic Pockets by The Bitmap Brothers.
- [Demonstration for DOS](https://archive.org/details/MagicPocketsDemo) (1992)
- [Image of the floppy disk](https://archive.org/details/magic-pockets-mindscape-inc.-kfx-720k), published by Mindscape

None of them was opened for this page.

## Related formats

- [DEGAS image](../d/degas-image.md): what a `.PIP` is after unpacking
- [Gods pictures (packed PI1)](../g/gods-pi1.md): another game by The Bitmap Brothers with DEGAS pictures, packed in another way

## Technical specification

**`.PAK`, unpacked.** There is no header; only the name of the file tells which size its pictures have. A picture is stored as whole planes, one after another. Each byte has 8 pixels, the top bit on the left.

- With a mask there are five planes: the mask, then bit 0, 1, 2 and 3 of the colour number. A picture of 32 × 32 takes 640 bytes, one of 16 × 16 takes 160. A set bit in the mask is a clear pixel.
- The pieces of the levels have only the four colour planes, 256 bytes for 32 × 16 pixels.

**`.PIP`, unpacked.** 32,066 bytes: 2 bytes for the kind of screen, 16 colours of 2 bytes, 32,000 bytes of pixels and 32 bytes about moving colours, as in DEGAS Elite.

**`LOGO1.HUF`.** The first 4 bytes are the unpacked size, little-endian. The rest is packed with LZHUF, the well-known mix of LZSS and Huffman codes that change as the file goes on, with a window of 4,096 bytes filled with spaces, written from place 4,036 on. The longest copy has 60 bytes: a symbol from 256 on stands for a length of the symbol − 253. The distance in the file is one less than the real one, and its high part uses the fixed table of LZHUF. Unpacked it has 32,000 bytes: for each of the 200 rows, 40 bytes for bit 0 of the colour number, then 40 bytes each for bits 1, 2 and 3.

**Palettes.** The `.PAK` files and the logo have none. Each of the game's four worlds has 16 colours inside the program, and the logo has its own there.

## Open questions and notes

- The wiki pages and the remake are by the same person, and no other reader was found. The note on `.pip` first took the file for something else; only its last part, from 2026, says that it is a DEGAS picture.
- The game came out for other computers in 1991. The remake gives 1994 for the DOS version, but the demonstration for DOS has files of April and May 1992.

## Sources

- [re-magicpockets](https://github.com/VorticonCmdr/re-magicpockets) (year of the DOS version); <https://en.wikipedia.org/wiki/Magic_Pockets> (year of the game)
- [ModdingWiki: Magic Pockets Sprite Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Sprite_Format)
- [Tileset Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Tileset_Format)
- [Logo Image Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Logo_Image_Format)
- [Image Format](https://moddingwiki.shikadi.net/wiki/Magic_Pockets_Image_Format)
- [`.pak`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/pak.md)
- [`.pip`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/pip.md)
- [RNC packing](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/docs/formats/rnc.md)
- [`pak.js`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/web/core/pak.js)
- [`palette.js`](https://github.com/VorticonCmdr/re-magicpockets/blob/0b5a354923114df37cfe1bab1696cd5b528df5f0/web/core/palette.js)
- [Demonstration for DOS](https://archive.org/details/MagicPocketsDemo): the dates of its files
