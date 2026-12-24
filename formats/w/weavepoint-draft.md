---
id: weavepoint-draft
name: "WeavePoint draft (WPO)"
also_known_as: []
kinds: ["vector"]
extensions: ["wpo"]
mime_types: []
platforms: ["Windows"]
developers: ["WeavePoint"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# WeavePoint draft (WPO)

A weaving draft of the program WeavePoint, with the threading, the tie-up and treadling or the lift plan, and the colours of the threads.

## How to recognise it

The first byte is 123 (7B hexadecimal) and the third is 100, 101 or 102. That is a weak sign without the ending.

## Versions and variants

The second byte is the version. dtx_to_wif knows versions up to 7. Before version 4, colours went from 0 to 63.

## What opens it

| Program | What it does |
|---|---|
| [WeavePoint](https://www.weavepoint.com/wpomain.html) | its own file |
| [dtx_to_wif](https://github.com/r-owen/dtx_to_wif) (Python, MIT) | reads it and writes [WIF](../w/weaving-information-file.md), without notes, thickness and spacing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dtx_to_wif: `wpo_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/wpo_reader.py). WeavePoint gave its author the main parts of the layout, but not all

## Samples

- [dtx_to_wif, `basic_wpo`](https://github.com/r-owen/dtx_to_wif/tree/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/test_data/basic_wpo) has 8, each with a WIF of the same draft

## Original software

- [WeavePoint demo](https://www.weavepoint.com/wdemover.html), from its maker

## Related formats

- [WIF](../w/weaving-information-file.md), the shared file of weaving programs
- [Fiberworks DTX](../f/fiberworks-dtx.md), [TempoWeave TWA](../t/tempoweave-draft.md) and [ProWeave WRK](../p/proweave-draft.md) are drafts of other programs

## Technical specification

Numbers of two bytes have their high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 123 |
| 1 | 1 | version |
| 2 | 1 | 100: lift plan. 101: tie-up, with one treadle for each weft thread. 102: tie-up, with any number of treadles |
| 3 | 1 | zoom on the screen, 1 to 20 |
| 4 | 1 | number of shafts |
| 5 | 1 | number of treadles |
| 6 | 1 | not known |
| 7 | 1 | 0 if the shafts go up |
| 8 | 1 | not known |
| 9 | 1 | warp threads to the inch |
| 10 | 1 | weft threads to the inch |
| 11 | 2 | not known |
| 13 | 2 | number of warp threads |
| 15 | 2 | number of weft threads |
| 17 | 7 | not known |

From offset 24 these parts follow each other:

1. The threading: a count in two bytes, then the shaft of each warp thread in a byte.
2. The colours of the warp threads, stored the same way, as places in the palette from 0.
3. The colours of the weft threads, the same way.
4. In type 100, the lift plan: a count in two bytes, then a mask of shafts for each weft thread. In types 101 and 102, the tie-up: a mask of shafts for each treadle, with no count before it. After it stands the treadling: a count in two bytes, then for each weft thread the number of its treadle in type 101, or a mask of treadles in type 102.
5. 66 bytes for "translation grids", not described.
6. The palette: a count in one byte, then red, green and blue for each colour.

A mask takes as few bytes as it needs, for example 2 bytes for 9 to 16 shafts. Its low byte stands first, unlike the other numbers. The lowest bit is shaft or treadle 1.

How to draw the cloth from this is told on the [WIF page](../w/weaving-information-file.md).

## Open questions and notes

- Notes, and the thickness and spacing of single threads, are in the file, but no one has published where.

## Sources

- Date: not found.
- [dtx_to_wif: `wpo_reader.py`](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/src/dtx_to_wif/wpo_reader.py)
- [dtx_to_wif: documentation](https://github.com/r-owen/dtx_to_wif/blob/4fd2a45e9eecfe75a7caa7a00b4ff8ce40ae8c74/docs/index.md)
- [WeavePoint](https://www.weavepoint.com/wpomain.html)
