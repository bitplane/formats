---
id: total-annihilation-font
name: "Total Annihilation font (FNT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Cavedog Entertainment"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Total Annihilation font (FNT)

The letters of the menus and the game screen of Total Annihilation. They have one colour, which the game chooses.

## How to recognise it

There is no mark. The first byte is the height, and the second is 0 in the files of the game.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [nanolathe](https://github.com/nanolathe-gg/nanolathe) | a new engine for the game |
| [Open Annihilation](https://github.com/open-annihilation/open-annihilation) | another new engine |
| [kbot](https://github.com/coreprime/kbot) | writes the letters as PNG and draws text with them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanolathe: FNT](https://nanolathe.gg/docs/formats/fnt)
- [kbot: FNT](https://github.com/coreprime/kbot/blob/0ab97bfd2633983ba276a3e67ceb76eac95731ff/docs/formats/fnt.md)
- Open Annihilation: [`font.cpp`](https://github.com/open-annihilation/open-annihilation/blob/cde972f066a12aa8fb4c7ecdc7cbcdbfa182fe2d/src/formats/fnt/src/font.cpp)

## Samples

None recorded yet.

## Original software

- [Total Annihilation, demo](https://archive.org/details/TotalAnnihilation_201405), 1997, Windows (21,540,864 bytes)
- [Total Annihilation 1.0](https://archive.org/details/total-annihilation-us-1997-win-1.0), Cavedog Entertainment, 1997, Windows, version for the USA, 2 CDs

## Related formats

- [GAF (Total Annihilation)](../g/gaf-total-annihilation.md): the other pictures of the game

## Technical specification

Places count from the start of the file. Numbers of 2 bytes have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | height of all characters |
| 1 | 1 | not used, 0 |
| 2 | 1 | shift up, with sign: the first row is drawn at the pen's y minus this |
| 3 | 1 | first character |
| 4 | 2 × (256 − first) | place of each character up to 255; 0 if there is none |

A character:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width, and at the same time the step to the next one |
| 1 | (width × height + 7) / 8 | pixels |

The pixels are one stream of bits. A row does **not** start at a new byte. The top row comes first, the highest bit is the left pixel, and 1 is ink. So pixel x, y is bit y × width + x.

## Open questions and notes

- The three readers agree on the pixels. Open Annihilation reads the header as two numbers of 2 bytes, height and shift, and always expects 256 places. The fonts of the game work both ways, as their second byte and their first character are 0.
- All three come from looking at the game and its files. At least nanolathe and kbot were written with much help from an AI.

## Sources

- Date: [Total Annihilation, demo](https://archive.org/details/TotalAnnihilation_201405), 1997
- [nanolathe: FNT](https://nanolathe.gg/docs/formats/fnt)
- [kbot: FNT](https://github.com/coreprime/kbot/blob/0ab97bfd2633983ba276a3e67ceb76eac95731ff/docs/formats/fnt.md)
- Open Annihilation: [`font.cpp`](https://github.com/open-annihilation/open-annihilation/blob/cde972f066a12aa8fb4c7ecdc7cbcdbfa182fe2d/src/formats/fnt/src/font.cpp)
