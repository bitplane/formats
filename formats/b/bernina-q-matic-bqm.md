---
id: bernina-q-matic-bqm
name: "BERNINA Q-matic quilting path (BQM)"
also_known_as: ["BQM"]
kinds: ["vector"]
extensions: ["bqm"]
mime_types: []
platforms: ["Windows"]
developers: ["BERNINA"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# BERNINA Q-matic quilting path (BQM)

A design for Q-matic, the computer that drives BERNINA's quilting machines on a frame. Some of BERNINA's sewing machines take it too, like the 990. A path can be made larger or smaller and the stitches keep their length, as the number of stitches in an inch is set on the machine.

## How to recognise it

It looks like a text of numbered lines, like `N10G00X0.0000Y-0.0000`. [Innova's PAT](../i/innova-autopilot-pat.md) and other files for machine tools have such lines too, so go by the ending.

## Versions and variants

| Ending | What it is |
|---|---|
| `.bqm` | design |
| `.bqp` | project of the Q-matic program |

## What opens it

| Program | What it does |
|---|---|
| Q-matic (BERNINA) | reads and writes. It also takes in DXF |
| [Pro-Stitcher Designer](https://prostitcher.com/prostitcher-designer/) | reads and writes |
| [Embird](https://www.embird.net/sw/embird/formats.htm) | lists it |

This comes from the tool's own source, documentation or format list. Whether the programs work hasn't been tested.

## Documentation

- [BERNINA: Q-matic manual](https://www.bernina.com/BERNINA/media/Support/Software/Q-Matic/Documents/EN/01-1018305_10A_04_print_manual_Q-maticSW_EN.pdf) (PDF), on use
- [WeAllSew: a design in BQM](https://weallsew.com/bernina-bqm-stars/), on which machines take it

Two searches found no layout and no open reader.

## Samples

- [Stitchables](https://github.com/kohai-ut/Stitchables/tree/e4e56a2d6f1c26fdfbaf8b65d705926d95fcc5ea) (CC BY-SA): 17 designs, each also as SVG

## Original software

None recorded yet.

## Related formats

- [BERNINA ARQ](bernina-arq-quilt.md): another quilting file by the same maker
- [Statler QLI](../s/statler-qli.md), and the other paths listed there

## Technical specification

No description of the layout was found. **What follows is our own reading**, from the first 18 lines of one file of Stitchables:

| Part | What it looks like |
|---|---|
| `N10` | number of the line. The file starts at 10 and goes up by 1 |
| `G00` | move to a point without sewing. Only the first line has it |
| `G01` | sew a straight line to a point |
| `X`, `Y` | the point, with four decimals. All are counted from the same origin |

These are codes that machine tools use. The numbers fit inches: each of them is a whole number of tenths of a millimetre. Lines end with LF.

## Open questions and notes

- The reading rests on the start of one file. How a file ends, and whether arcs, needle stops or pauses occur, isn't known.

## Sources

- Date: not found
- [BERNINA: Q-matic manual](https://www.bernina.com/BERNINA/media/Support/Software/Q-Matic/Documents/EN/01-1018305_10A_04_print_manual_Q-maticSW_EN.pdf) (PDF)
- [WeAllSew: a design in BQM](https://weallsew.com/bernina-bqm-stars/)
- [Stitchables: Empire symbol](https://github.com/kohai-ut/Stitchables/tree/e4e56a2d6f1c26fdfbaf8b65d705926d95fcc5ea/blocks/empire-symbol), for the lines
