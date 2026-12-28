---
id: gamecube-bfn
name: "GameCube font (BFN)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bfn"]
mime_types: []
platforms: ["GameCube"]
developers: ["Nintendo"]
first_released: "<=2002"
date_basis: "sourced limit: the year of a game that uses it"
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

# GameCube font (BFN)

Fonts of games for the Nintendo GameCube, such as The Legend of Zelda: The Wind Waker. The letters are cells of equal size on one or more textures.

## How to recognise it

The first 8 bytes are `FONTbfn1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NintyFont](https://github.com/hadashisora/NintyFont) | opens the font and shows its letters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reverse Engineering Wiki: GameCube Font BFN](https://rewiki.miraheze.org/wiki/GameCube_Font_BFN)
- NintyFont, [`jutresfont.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/jutresfont.cpp), [`gly1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/gly1.cpp), [`map1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/map1.cpp), [`wid1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/wid1.cpp) and [`inf1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/inf1.cpp)

## Samples

None recorded yet.

## Original software

The program that makes the fonts was not found. A game that holds such files:

- [The Legend of Zelda: The Wind Waker](https://archive.org/details/legend-of-zelda-the-the-wind-waker-europe-en-fr-de-es-it), GameCube, European disc

It was not opened for this page.

## Related formats

- [Nintendo Wii font (BRFNT)](../n/nintendo-revolution-font.md), [Nintendo DS font (NFTR)](../n/nintendo-nitro-font.md), [Nintendo console font (BRFNT, BCFNT, BFFNT)](../n/nintendo-bffnt.md): later fonts for Nintendo's consoles, built in a similar way

## Technical specification

Numbers have the high byte first.

**Head, 32 bytes:** `FONTbfn1`, size of the file (4 bytes), number of blocks (4), 16 empty bytes. The blocks follow one another. Each starts with a name of 4 letters and its size (4 bytes), which includes those 8 bytes.

**`INF1`**

| Offset | Size | Meaning |
|---|---|---|
| 0x08 | 2 | kind of character codes: 0 one byte, 1 two bytes, 2 one or two bytes (such as Shift-JIS) |
| 0x0A | 2 | height above the baseline |
| 0x0C | 2 | depth below it |
| 0x0E | 2 | width of a character |
| 0x10 | 2 | height of a line |
| 0x12 | 2 | character shown for missing ones |
| 0x14 | 12 | empty |

**`GLY1`**, the pictures. There can be several.

| Offset | Size | Meaning |
|---|---|---|
| 0x08 | 2 | first letter |
| 0x0A | 2 | last letter |
| 0x0C | 2 | width of a cell |
| 0x0E | 2 | height of a cell |
| 0x10 | 4 | size of one texture in bytes |
| 0x14 | 2 | kind of texture, see below |
| 0x16 | 2 | cells in a row |
| 0x18 | 2 | rows of cells |
| 0x1A | 2 | width of a texture |
| 0x1C | 2 | height of a texture |
| 0x1E | 2 | empty |
| 0x20 | | textures |

Kinds of texture: 0 I4, 1 I8, 2 IA4, 3 IA8, 4 RGB565, 5 RGB5A3, 6 RGBA8, 8 C4, 9 C8, 10 C14X2, 14 CMPR. They are the usual ones of the console, in its order of small blocks. [Nintendo Wii TPL](../n/nintendo-wii-tpl.md) describes them. The cells go from left to right and then down, without gaps.

**`MAP1`**, from character codes to letters. After the size come the way it works, the first code, the last code and one more number, 2 bytes each.

- **0:** the letter is the code minus the first code.
- **1:** the letter is worked out from a Shift-JIS code: (high byte − 0x88) × 188 + low byte − 0x40 − 94 + 796, and 1 less if the low byte is above 0x7F. If the number before is 1, another one follows that takes the place of 796.
- **2:** a table with 2 bytes for each code from the first to the last.
- **3:** pairs of a code and a letter, 2 bytes each. The number before them says how many.

**`WID1`**, the widths. After the size come the first and the last letter, 2 bytes each. Then each letter has two bytes: the space to its left and its width.

## Open questions and notes

- NintyFont's author calls the reader for way 1 of `MAP1` "probably broken". It follows code taken from a game.
- NintyFont reads only the first texture of each `GLY1`, though the wiki says there can be more. It takes the space to the left as a number with a sign.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Legend_of_Zelda:_The_Wind_Waker>
- [Reverse Engineering Wiki: GameCube Font BFN](https://rewiki.miraheze.org/wiki/GameCube_Font_BFN)
- [`jutresfont.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/jutresfont.cpp)
- [`gly1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/gly1.cpp)
- [`map1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/map1.cpp)
- [`wid1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/wid1.cpp)
- [`inf1.cpp`](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/formats/BFN1/inf1.cpp)
