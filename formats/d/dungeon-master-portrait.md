---
id: dungeon-master-portrait
name: "Dungeon Master champion portrait (CMP)"
also_known_as: ["Chaos Strikes Back portrait"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cmp"]
mime_types: []
platforms: ["Atari ST", "Amiga"]
developers: ["FTL Games"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Dungeon Master champion portrait (CMP)

A small picture of a player's champion, with the champion's name and title. The Portrait Editor on the utility disk of Chaos Strikes Back makes these files, so that players can give their heroes another face. The Atari ST and the Amiga use the same file.

## How to recognise it

The file is 508 bytes long and starts with the bytes `91 A7`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CMPConverter | by a player; turns CMP into BMP and back. The Dungeon Master Encyclopaedia links it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Dungeon Master Encyclopaedia, portrait files](http://dmweb.free.fr/community/documentation/file-formats/portrait-files/): all fields, the colours of both computers and which program accepts which header. It quotes the layout that Wayne Holder of FTL gave in the magazine CPU Newswire 4.03 of 19 January 1990

## Samples

None recorded yet.

## Original software

The Portrait Editor is part of the utility disk of Chaos Strikes Back. The Dungeon Master Encyclopaedia describes it.

## Related formats

- [Dungeon Master GRAPHICS.DAT](../d/dungeon-master-graphics-dat.md): the pictures of the game itself

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `91 A7` |
| 2 | 14 | seven words; the second is 1 in files from the Atari ST. The rest was reserved |
| 16 | 8 | first name in capitals, at most 7 letters, filled up with 0 |
| 24 | 20 | title, at most 19 letters, filled up with 0 |
| 44 | 464 | picture |

The seven words can all be 0 for the Atari ST and for the first English Amiga version. The second and third English Amiga versions refuse such a file. The portraits that came with the program have the words 000A 0001 0001 0001 0 0 0 or 0 0 0001 0001 0 0 0.

The picture has 32 × 29 pixels in 16 colours. It is the screen format of the Atari ST: 58 blocks of 8 bytes, two for each row, rows from the top. A block has 16 pixels as four words, one word for each bit plane, the lowest plane first. The top bit is the left pixel.

The colours are not in the file. The game shows portraits with these fixed colours, written as red, green, blue digits:

| Computer | Colours 0 to 15 |
|---|---|
| Atari ST (0 to 7) | 000 333 444 310 066 420 040 060 700 750 643 770 222 555 007 777 |
| Amiga (0 to F) | 000 666 888 620 0CC 840 080 0C0 F00 FA0 C86 FF0 444 AAA 00F FFF |

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/Chaos_Strikes_Back>: year of the game
- [Dungeon Master Encyclopaedia, portrait files](http://dmweb.free.fr/community/documentation/file-formats/portrait-files/)
