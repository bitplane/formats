---
id: mystic-towers-sprites
name: "Mystic Towers sprites"
also_known_as: ["SP"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["sp"]
mime_types: []
platforms: ["DOS"]
developers: ["Animation F/X"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# Mystic Towers sprites

The figures, objects and one of the fonts of Mystic Towers (1994), a DOS game about a wizard. A file holds a set of pictures with 256 colours, for example all the pictures of one kind of monster. The files are inside the game's archive, `RGMYSTUS.DAT` in the full game and `SWMYSTUS.DAT` in the shareware version.

## How to recognise it

There is no signature. The file starts with a count and a list of offsets, and the first offset is 2 + 4 × the count. The game's sound files, `.SBK` and `.PCS`, start in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pc-mystictowers-doc](https://github.com/vs-sr-dev/pc-mystictowers-doc) (scripts and notes, made with the help of AI: its commits name Claude as co-author) | its script `sp.py` reads all pictures and checks them; it doesn't save them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Mystic Towers Sprite Format](https://moddingwiki.shikadi.net/wiki/Mystic_Towers_Sprite_Format), by K1n9_Duk3
- pc-mystictowers-doc: [sprites](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/08-sprites-and-the-conversion.md), [palettes and fonts](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/09-screens-palettes-fonts.md) and the [archive](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/06-the-container-with-an-index.md), found by measuring the files of the shareware version

## Samples

- Inside `SWMYSTUS.DAT` (2,281,633 bytes, July 1994) of the shareware version, below. The sprites aren't there as single files

## Original software

Mystic Towers, published by Apogee Software. RGB Classic Games has a [page about it](https://www.classicdosgames.com/game/Mystic_Towers.html).
- Shareware: [1mystic.zip](https://www.classicdosgames.com/files/games/animationfx/1mystic.zip), or [version 1.1](https://archive.org/details/ayers-software-repair-mystic-towers) on archive.org
- [Full game](https://archive.org/details/msdos_Mystic_Towers_1994) (1994)

None of them was opened for this page.

## Related formats

- [AMOS Sprite Bank](../a/amos-sprite-bank.md): the format of the Amiga program with which the figures were first drawn. Some of its files were left in the game's archive
- [Baron Baldric graphics](../b/baron-baldric-graphics.md): the game before this one, with other formats

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures |
| 2 | 4 each | offset of each picture from the start of the file |

Each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height |
| 4 | 2 | 0 or 5; the game doesn't read it. 5 is the number of bitplanes in the old Amiga files |
| 6 | 2 | signed: how far to move the picture to the left. Only the low 14 bits count |
| 8 | 2 | signed: how far to move it up |
| 10 | | the rows |

For each row there is one byte with the number of clear pixels on the left, one byte with the number of pixels that follow, and then those pixels, one byte each. What is left of the row is clear too. A pixel of colour 0 is also clear.

**Palette.** It is not in the file. The monsters have a file of their own with the same name and the ending `.SPP`: 32 colours, a byte each for red, green and blue, 0 to 63. The backgrounds are [PCX](../p/pcx.md) pictures with 256 colours.

## Open questions and notes

- The two descriptions were made apart from each other and agree on the layout. The notes of pc-mystictowers-doc report that all 2,002 pictures of the shareware version fit it.
- pc-mystictowers-doc calls the game it measured shareware. Its `RGMYSTUS.DAT` has 3,415,552 bytes, the same as in the full game on archive.org.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_3D_Realms_games>
- [ModdingWiki: Mystic Towers Sprite Format](https://moddingwiki.shikadi.net/wiki/Mystic_Towers_Sprite_Format)
- [sprites](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/08-sprites-and-the-conversion.md)
- [palettes and fonts](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/09-screens-palettes-fonts.md)
- [archive](https://github.com/vs-sr-dev/pc-mystictowers-doc/blob/df4c15f18db6f695d09a69981bdd0f45912629a6/docs/06-the-container-with-an-index.md)
