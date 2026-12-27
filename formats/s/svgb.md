---
id: svgb
name: "SVGB"
also_known_as: ["Binary SVG (Symbian)"]
kinds: ["vector", "icon or cursor"]
extensions: ["svgb"]
mime_types: []
platforms: ["Symbian"]
developers: ["Nokia"]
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
needs: ["date", "samples"]
---

# SVGB

A binary form of [SVG](../s/scalable-vector-graphics.md) for Symbian phones. Nokia made the programs that write and read it. The phones used it for icons, because it is smaller and faster to read than the text form. "SVGB" is also short for SVG Basic, a smaller set of SVG for simple devices, which is something else.

## How to recognise it

The first byte is `CC`, `CD`, `CE` or `CF`, and then come `56 FA 03`. The extension is `.svgb`. In phones these files are often inside a [MIF](../s/symbian-mif-icons.md) file. The program of the Symbian^3 developer kit also gives this extension to [NVG](../s/symbian-nvg.md) files, which begin with `nvg`.

## Versions and variants

| First byte | Numbers | Order of colours |
|---|---|---|
| `CC` | floating point | blue, green, red |
| `CD` | whole numbers, 65,536 for 1.0 | blue, green, red |
| `CE` | whole numbers, 65,536 for 1.0 | red, green, blue |
| `CF` | floating point | red, green, blue |

NVG-Decoder's page connects the first two with S60 version 3, `CE` with its Feature Pack 2 and `CF` with Symbian^3.

## What opens it

| Program | What it does |
|---|---|
| [SVG Engine](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/SVG/SVGEngine/src/Svgdecoder.cpp) (Nokia, open source, for the phone itself) | reads all four kinds |
| [svgb2svg](https://sourceforge.net/projects/svgb2svg/) (open source, by Ilya Averyanov and Anton Mihailov) | converts to SVG; built on a decoder by Slava Monich |
| [NvgConvSymbian](https://github.com/zaiood999/NvgConvSymbian) (for Symbian phones) | converts SVGB and NVG to SVG, also from MIF and ZIP files |
| [NVG-Decoder](https://github.com/WunderWungiel/NVG-Decoder) (JavaScript, by Wunder Wungiel) | converts SVGB and NVG to SVG in the browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NVG-Decoder: nvg2svg.js](https://github.com/WunderWungiel/NVG-Decoder/blob/88202132662d8a37c72acfef0227228fc1dee74a/web/nvg2svg.js): the comment at the top describes the whole layout. It was worked out from the encoder in the Symbian^3 developer kit and from an older converter.
- [Nokia's reader, `Svgdecoder.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/SVG/SVGEngine/src/Svgdecoder.cpp), under the Eclipse Public License

## Samples

None found yet.

## Original software

`svgtbinencode` from Nokia's developer kits changes SVG to SVGB, say the [release notes of mifconv](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt), the program that puts the files into [MIF](../s/symbian-mif-icons.md) files. No copy of it was found by itself. The [S60 3rd Edition SDK](https://archive.org/details/S603rdSDKV1.0), Nokia, 2006, is one of the kits; whether it has the program is not known here.

It was not opened for this page.

## Related formats

- [SVG](../s/scalable-vector-graphics.md)
- [Symbian MIF icons](../s/symbian-mif-icons.md)
- [Symbian NVG](../s/symbian-nvg.md): the later form

## Technical specification

From NVG-Decoder's description. The low byte comes first, and numbers are 32 bits. After the 4 bytes of the signature the SVG tree follows as codes:

| Byte | Meaning |
|---|---|
| 0 to 48 | an element, such as 0 `svg`, 11 `g`, 30 `path`, 33 `rect` |
| 253 | text |
| 254 | end of an element |
| 255 | end of the file |

An element is followed by its settings: a 16-bit number for the name and then the value, until the number 1000. The kind of value depends on the name. Some of them are:

- **Text:** its length in bytes (1 byte), then 2 bytes for each letter. Text of more than 127 letters is cut.
- **Colour:** 32 bits; `01FFFFFF` is no colour and `02FFFFFF` the current one.
- **Path:** number of steps (16 bits), one byte for each step (0 move, 1 line, 2 and 3 curves, 4 close), number of values (16 bits), and the values.

The encoder of the developer kit loses some things: it writes arcs as empty paths and gradients on lines as black.

## Open questions and notes

The page of NvgConvSymbian thanks Wunder Wungiel for the decoder it is based on, and Claude, an AI program, for help with writing it.

## Sources

- <https://sourceforge.net/projects/svgb2svg/>
- <https://github.com/zaiood999/NvgConvSymbian>
- <https://github.com/WunderWungiel/NVG-Decoder/blob/88202132662d8a37c72acfef0227228fc1dee74a/web/nvg2svg.js>
- [svgb_decoder.cpp](https://github.com/huellif/svgb2svg/blob/97e1895b410292677876a2c56608a1306a85fd15/svgb_decoder.cpp), a copy of svgb2svg's source; it has the same four signatures and codes
- Date: no source
- [`Svgdecoder.cpp`](https://github.com/SymbianSource/oss.FCL.sf.mw.svgt/blob/a6e9f61716263f102bd673b7b9161c4519b95dae/svgtopt/SVG/SVGEngine/src/Svgdecoder.cpp) and [mifconv: release notes](https://github.com/SymbianSource/oss.FCL.sf.mw.platformtools/blob/68e210607f481f1ec30ab607dd5c6176a4e6f913/gfxconversion/mifconv/group/ReleaseNotes_Mifconv.txt)
