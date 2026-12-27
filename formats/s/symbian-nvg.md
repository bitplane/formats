---
id: symbian-nvg
name: "Symbian NVG"
also_known_as: ["NVG"]
kinds: ["vector", "icon or cursor"]
extensions: ["nvg", "svgb"]
mime_types: []
platforms: ["Symbian"]
developers: ["Nokia"]
first_released: "2010"
date_basis: "sourced limit: the year of the first system that used it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Symbian NVG

Icons and theme pictures of Nokia phones with Symbian^3, as drawings in a binary form. NVG took the place of [SVGB](../s/svgb.md). Its drawing steps are those of OpenVG, a standard for graphics chips, so a phone can draw them quickly.

## How to recognise it

Begins with `6E 76 67` (`nvg`) and a version number, 2. Files can have the extension `.nvg` or `.svgb`; the developer kit's program uses the second.

## Versions and variants

Only version 2 is known. Nokia's own reader needs version 2 or later. It also knows two kinds of NVG file: the one described here, which it calls NVG-CS, and NVG-TLV, which is built in another way. The lowest two bits of the number at offset 6 tell them apart: 0 for the first, 1 for the second. The program in the developer kit writes SVGB instead when a drawing uses something that NVG lacks, such as dashed lines.

## What opens it

| Program | What it does |
|---|---|
| [NVG decoder](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/nvgdecoder/src/nvg.cpp) (Nokia, open source, for the phone itself) | draws both kinds of NVG |
| [NVG-Decoder](https://github.com/WunderWungiel/NVG-Decoder) (JavaScript, by Wunder Wungiel) | converts to SVG in the browser |
| [NvgConvSymbian](https://github.com/zaiood999/NvgConvSymbian) (for Symbian phones) | converts to SVG; based on NVG-Decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NVG-Decoder: nvg2svg.js](https://github.com/WunderWungiel/NVG-Decoder/blob/88202132662d8a37c72acfef0227228fc1dee74a/web/nvg2svg.js): the comment at the top describes the whole layout
- [Nokia's reader, `nvg.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/nvgdecoder/src/nvg.cpp) for NVG-CS and [`TLVRenderer.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/nvgdecoder/src/TLVRenderer.cpp) for NVG-TLV, under the Eclipse Public License

## Samples

- [NVG-Decoder: examples](https://github.com/WunderWungiel/NVG-Decoder/tree/88202132662d8a37c72acfef0227228fc1dee74a/examples) (not opened)

## Original software

Nokia's developer kits for Symbian^3 have the program `svgtbinencode`, which makes these files. [mifconv](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt), whose source is public, calls it to fill [MIF](../s/symbian-mif-icons.md) files. No copy of `svgtbinencode` was found by itself.

## Related formats

- [SVGB](../s/svgb.md): the form before it
- [Symbian MIF icons](../s/symbian-mif-icons.md)
- [SVG](../s/scalable-vector-graphics.md)

## Technical specification

From NVG-Decoder's description. The low byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `nvg` |
| 3 | 1 | version, 2 |
| 4 | 2 | length of the header, 52 |
| 26 | 2 | how path values are stored; always 3, whole numbers with 65,536 for 1.0 |
| 28 | 8 | scale and bias, which are not reliable |
| 36 | 16 | visible area: x, y, width and height, floating point |

After the header come the number of data blocks and the position of each (16 bits), and then the number of commands and the commands. A command is 32 bits, with its code in the highest byte:

| Code | Meaning |
|---|---|
| 4, 5 | choose the paint for areas or lines, with opacity |
| 6 | choose the colours of a gradient |
| 7 | draw a path |
| 8 | move, turn or scale what follows |
| 9, 10, 11 | width, corners and ends, and corner limit of lines |

A data block is a path or a paint. A path has the number of steps (16 bits), one byte for each step, filler up to a multiple of 4 and the values. In the byte of a step the lowest bit says that its points count from the last one, and the other bits are the OpenVG number of the step. A paint begins with its kind: 1 one colour, 2 straight gradient, 3 round gradient, 4 list of gradient colours.

## Open questions and notes

The author of NVG-Decoder studied the encoder `svgtbinencode.exe`. Paths, areas, straight gradients and arcs were checked against its output. Lines and round gradients come only from reading the program.

## Sources

- <https://github.com/WunderWungiel/NVG-Decoder>
- <https://github.com/WunderWungiel/NVG-Decoder/blob/88202132662d8a37c72acfef0227228fc1dee74a/web/nvg2svg.js>
- Date: <https://en.wikipedia.org/wiki/Symbian> (Symbian^3 is from 2010)
- [`nvg.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/nvgdecoder/src/nvg.cpp): the kinds, and the same places in the head as in NVG-Decoder's description
- [mifconv: release notes](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt)
