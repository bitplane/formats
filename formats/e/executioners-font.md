---
id: executioners-font
name: "Executioners font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Bloodlust Software"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "software that opens it"]
---

# Executioners font

The font of the DOS game Executioners. It is a list of offsets and a set of small packed pictures, in the same packing as the game's other graphics.

## How to recognise it

There is no signature. The first 512 bytes are offsets, each either 0 or at least 0x200.

## Versions and variants

None recorded.

## What opens it

The game itself. No other program is known for the font as a whole. The [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) reads single pictures of the game.

## Documentation

- [ModdingWiki, Executioners Font Format](https://moddingwiki.shikadi.net/wiki/Executioners_Font_Format): the font
- [ModdingWiki, Executioners RLE Format](https://moddingwiki.shikadi.net/wiki/Executioners_RLE_Format): the packing

## Samples

- The demo linked below has a file `FONT.VOL` with 6,977 bytes. It was not opened

## Original software

- [Executioners](https://archive.org/details/Executioners) (1992) for DOS, the shareware game and a demo
- [Executioners, another copy](https://archive.org/details/msdos_Executioners_1992) (1992)
- [Executioners for the PC-98](https://archive.org/details/executioners-pc98) (Softec, 1993). Whether it has the same files is not known

None of them was opened for this page.

## Related formats

[Executioners sprites and pictures (VOL)](../e/executioners-sprite.md) has the packing of the pictures.

## Technical specification

The file starts with 256 offsets of 2 bytes, the low byte first, one for each character. They count from the start of the file. 0 means that there is no such character.

At each offset is a picture that is packed line by line, with clear pixels. The page about the sprites describes it: a head of 4 bytes with width and height, then runs.

In the game's file there is one byte without a use between two pictures. The game also reads files without these bytes, and lets several characters share a picture.

The original font has no space. The game then uses a gap of 6 pixels. If the font has a character 32, its width is used.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ModdingWiki, Executioners](https://moddingwiki.shikadi.net/wiki/Executioners): the year of the game. The format is at least as old
- [ModdingWiki, Executioners Font Format](https://moddingwiki.shikadi.net/wiki/Executioners_Font_Format)
- [ModdingWiki, Executioners RLE Format](https://moddingwiki.shikadi.net/wiki/Executioners_RLE_Format)
