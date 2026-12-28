---
id: westwood-vqp
name: "Westwood VQP colour tables"
also_known_as: ["VQ Palette"]
kinds: ["raster"]
extensions: ["vqp"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Westwood VQP colour tables

A helper file for the films of Command & Conquer: Red Alert. With it the game could stretch a film from 320 to 640 pixels and put a fitting colour of the palette between two neighbours.

## How to recognise it

No signature. The size is 4 + 32,896 × the number at the start. The file has the name of a `.VQA` film.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [Command & Conquer: Red Alert](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/CODE/CONQUER.CPP) (C++) | the game itself, whose source code its maker has opened. It loads the file when it plays a film |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

No other program was found.

## Documentation

- Iron Curtain, [Binary codecs](https://iron-curtain-engine.github.io/iron-curtain-design-docs/formats/binary-codecs.html), section on VQP, after the source code of Red Alert

## Samples

- Two `.vqp` files on each of the two discs of [the Dutch edition](https://archive.org/details/Command_And_Conquer_-_Red_Alert_1996_Dice_NL), in the main folder beside the films. One is `SIZZLE.VQP`.

## Original software

- Command & Conquer: Red Alert (1996), [the two discs](https://archive.org/details/command-and-conquer-red-alert-1996-westwood-studios-2-cd-set) and [a Dutch edition](https://archive.org/details/Command_And_Conquer_-_Red_Alert_1996_Dice_NL). They were not opened for this page.

## Related formats

- [Westwood VQA](../w/westwood-vqa.md), the films

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | number of tables, low byte first |
| 4 | 32,896 each | the tables |

A table answers the question: which colour number lies between colour a and colour b? It would have 256 × 256 entries of a byte. As the order of a and b doesn't matter, only half is stored: row y (0 to 255) has the entries for x = 0 to y, so y + 1 bytes. The entry for a > b is byte a × (a + 1) / 2 + b of the table.

The colour between two others is the entry of the palette that is nearest to their average, by the sum of the squares of the differences in red, green and blue.

To stretch a row, the game puts a pixel between each two neighbours and takes its colour from the table. The film has one table for each change of the palette.

## Open questions and notes

- The description was compared with the source code of the game. Both agree. If a film has no such file, the game takes `AAGUN.VQP`.
- The source code also has a function that reads a table stored in full: 65,536 bytes, without a number in front. Which files it is for wasn't looked up.

## Sources

- Date: <https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert>
- Red Alert, [CONQUER.CPP](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/CODE/CONQUER.CPP) and [INTERPAL.CPP](https://github.com/electronicarts/CnC_Red_Alert/blob/0dc09bb1d6188d1ec79ab4765b22a48b75ffee32/CODE/INTERPAL.CPP)
- [Binary codecs](https://iron-curtain-engine.github.io/iron-curtain-design-docs/formats/binary-codecs.html)
