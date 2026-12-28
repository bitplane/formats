---
id: stos-memory-bank
name: "STOS memory bank"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["mbk", "mbs"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "1988"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "STOS memory bank"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stosBank"]
opened_by: "open tool"
status: researched
needs: []
---

# STOS memory bank

STOS memory bank (MBK) is a file format associated with STOS: The Game Creator, a toolkit and programming language (STOS Basic) for creating games for Atari ST computers. It stores various types of resource data, primarily graphics and music.

## How to recognise it

Files begin the ASCII signature "`Lionpoubnk`".

Names other tools give it: `STOS Memory Bank`, `STOS data`, `deark: stos (STOS MBK)`, `deark: stos (STOS Sprite Bank)`.

## Versions and variants

Each bank has a kind. deark reads sprites, icons and packed screens. Other kinds hold music or other data without pictures.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| deark | reads sprite, icon and packed screen banks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [STOS Memory Bank file format](https://www.atari-wiki.com/index.php?title=STOS_Memory_Bank_file_format)
- [Atari-Forum Wiki: STOS Memory Bank](https://temlib.org/AtariForumWiki/index.php?title=STOS_Memory_Bank_file_format&action=raw): a bank of sprites
- [deark's reader](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mbk.c): the header, sprites, icons and packed screens

## Samples

- <http://cd.textfiles.com/suzybatari2/stos/> ...
- [dexvert samples: stosBank](https://sembiance.com/fileFormatSamples/image/stosBank/)
- [dexvert samples: stosBAS](https://sembiance.com/fileFormatSamples/document/stosBAS/)

## Original software

- [STOS: The Game Creator 1.03](https://archive.org/details/stos-the-game-creator-v1.03di-1988-09-atart-st): 1988; disc images of the language, the accessories and the games
- [STOS: The Game Creator, user guide](https://archive.org/details/STOS_The_Game_Creator_User_Guide_1988): the manual, 1988

The program was not opened for this page.

## Related formats

- [Picture Packer](../p/picture-packer.md)
- [STOS packed screen](../s/stos-packed-screen.md)

## Technical specification

High byte first. After `Lionpoubnk` and the bank number comes the data. A sprite bank starts with `19 86 19 87`. Then it says where the sprites for the low, medium and high resolution start and how many there are of each. Each sprite has pixels and a mask, which says where it is see-through.

The header, by deark:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | `Lionpoubnk` |
| 10 | 4 | number of the bank |
| 14 | 1 | kind: 0x01 work, 0x02 screen, 0x81 data, 0x82 data screen, 0x84 set, 0x85 packed files |
| 15 | 3 | size |
| 18 | | data |

A sprite bank, counted from the `19 86 19 87` at offset 18 of the file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `19 86 19 87` |
| 4 | 12 | where the lists of sprites for low, medium and high resolution start, 4 bytes each; past the end of the file if there are none |
| 16 | 6 | how many sprites each list has, 2 bytes each |
| 22 | | lists of sprites |

deark counts all three places from offset 4 of this table. The wiki says that each is counted from the number itself, which is the same for the first and 4 and 8 bytes further for the others.

An entry in a list has 8 bytes: the place of the data (4; deark counts it from the start of the list), the width in units of 16 pixels (1), the height (1), and the hot spot of the sprite from the left and from the top (1 each). After the lists come `PALT` and 16 colours of 2 bytes. The data of a sprite is its pixels, as in the memory of the screen, and a mask with one bit per pixel. The wiki says that the mask comes after the pixels; deark reads the mask first.

## Open questions and notes

- The wiki and deark don't agree on the order of pixels and mask in a sprite bank, nor on where the places of the second and third list are counted from.

## Sources

- Date: <https://en.wikipedia.org/wiki/STOS_BASIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/STOS_memory_bank), CC0
- [dexvert: `src/format/image/stosBank.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stosBank.js)
- [deark: `modules/mbk.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mbk.c)
- <https://www.atari-wiki.com/index.php?title=STOS_Memory_Bank_file_format>
- [Atari-Forum Wiki: STOS Memory Bank](https://temlib.org/AtariForumWiki/index.php?title=STOS_Memory_Bank_file_format&action=raw)
