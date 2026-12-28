---
id: starcraft-fnt
name: "StarCraft font (FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Blizzard Entertainment"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# StarCraft font (FNT)

The fonts of StarCraft (1998). A letter has up to 8 colours and is packed by leaving out the clear pixels in front of each drawn one.

## How to recognise it

The file starts with `FONT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PyMS](https://github.com/poiuyqwert/PyMS) | a set of tools for changing the game; its part PyFNT opens and writes the fonts, and trades them for BMP pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Staredit Network wiki: [Font file format (unencrypted)](https://wiki.staredit.net/wiki/Font_File_Format_%28Unencrypted%29)
- PyMS, [`FNT.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/FNT.py)

## Samples

None recorded yet.

## Original software

- [StarCraft, demo](https://archive.org/details/SCDEMO), Windows, 1998
- [StarCraft, shareware version](https://archive.org/details/StarCraftUSAShareware), 1998, disc image
- [StarCraft](https://archive.org/details/starcraft-1998-blizzard-cd), 1998, CD

## Related formats

- [StarCraft star background](../s/starcraft-star-background.md): another file of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FONT` |
| 4 | 1 | first character |
| 5 | 1 | last character |
| 6 | 1 | largest width |
| 7 | 1 | largest height |
| 8 | 4 each | place of each character from the start of the file, 0 if it has no picture |

There are last − first + 1 places.

A character has 4 bytes: width, height, x offset and y offset inside the largest box. Then come the packed pixels, by rows from the top. Each byte has two parts:

- the high 5 bits: how many clear pixels (colour 0) come first
- the low 3 bits: the colour of the one pixel after them

The clear pixels can run on over the end of a row into the next one. The data ends when width × height pixels are there. The last byte can stand for clear pixels only.

The 8 colours are not in the file. The game takes them from a small picture with a row of 8 colours for each text colour.

## Open questions and notes

- The title of the wiki page speaks of an unencrypted form. No description of another one was found.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarCraft_%28video_game%29>
- [Font file format (unencrypted)](https://wiki.staredit.net/wiki/Font_File_Format_%28Unencrypted%29)
- [`FNT.py`](https://github.com/poiuyqwert/PyMS/blob/6e325d2e9474716fa2be3aca6479ff7d29dbaab5/PyMS/FileFormats/FNT.py)
