---
id: novastorm-sprites-and-pictures
name: "Novastorm sprites and pictures"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr", "img"]
mime_types: []
platforms: ["DOS"]
developers: ["Psygnosis"]
first_released: "1994"
date_basis: "sourced; the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["novastormSpriteSheets"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Novastorm sprites and pictures

Sprites and pictures from the DOS game Novastorm by Psygnosis (1994).

## How to recognise it

| Extension | Begins with | Also contains |
|---|---|---|
| `.spr`, sprites | `SHED` | `SPHS`, `EOFL` |
| `.img`, pictures | `PHED` | `PICC`, `EOFL` |

The game's videos also begin with `SHED`.

## Versions and variants

None recorded yet.

## What opens it

No program that opens it was found.

## Documentation

- [Novastorm Media](https://wiki.multimedia.cx/index.php?title=Novastorm_Media), MultimediaWiki: the videos and the general layout of blocks. It does not describe sprites or pictures

## Samples

- [The CD of the game](https://archive.org/details/novastorm-1994-ms-dos-cd-rom), inside `SCAVENG4.ISO`: 220 `.spr` files, for example `COMMON/SPRITES/BLBEAM.SPR`, and 28 `.img` files, for example `COMMON/CONSOLE.IMG`. They were not opened
- TrID's definitions were made from 217 sprite and 28 picture files; the videos of the same family are at samples.mplayerhq.hu/game-formats/novastorm-media

## Original software

- [Novastorm for DOS](https://archive.org/details/Novastorm_1994_Psygnosis), on archive.org. The game only reads the files.
- [Novastorm for DOS](https://archive.org/details/novastorm-1994-ms-dos-cd-rom) (1994), the CD
- [Demo](https://archive.org/details/Novastorm) (1994)

## Related formats

- [Novastorm Media](../n/novastorm-media.md): the films and sounds of the game

## Technical specification

From MultimediaWiki. The files are a row of blocks. Each has four letters, the length of its data (4 bytes, little-endian) and the data. `SPAL` is a palette with 6 bits for each colour, and `EOFL` is the end of the file.

What is in the blocks `SPHS`, `PHED` and `PICC` is not known.

## Open questions and notes

- a chain of named parts, each with a length: SHED and SPHS for sprites, PHED and PICC for pictures. The wiki describes the wrapper and calls the picture coding unknown

## Sources

- <https://wiki.multimedia.cx/index.php?title=Novastorm_Media>
- <https://archive.org/details/Novastorm_1994_Psygnosis>
- Date: <https://wiki.multimedia.cx/index.php?title=Novastorm_Media>
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
