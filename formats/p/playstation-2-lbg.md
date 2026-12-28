---
id: playstation-2-lbg
name: "LBG picture (PlayStation 2)"
also_known_as: ["LBG", "SPC"]
kinds: ["raster"]
extensions: ["lbg", "spc"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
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
needs: ["date", "samples", "documentation", "original software"]
---

# LBG picture (PlayStation 2)

A picture of visual novels for the PlayStation 2, with four bytes for each pixel. GARbro puts it with the files of KID, and the PS2 Visual Novel Tool with those of Regista. Packed files have the ending `.spc`.

## How to recognise it

`LBG` and a space, at 0 or at the place that the first u32 gives. A packed file starts with its unpacked size, and has the text only after unpacking.

## Versions and variants

| Ending | Difference |
|---|---|
| `.lbg`, or none | as it is |
| `.spc` | packed with LZSS |

An `.spc` file from an Xbox 360 game holds another picture: see [CRI XTX texture](../c/cri-xtx.md).

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture, packed or not |
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool) | converts packed files; see below for how far |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageLBG.cs) and [`ImageSPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageSPC.cs)
- [PS2 Visual Novel Tool, `regista.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/regista.gd): `extract_images`

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the names that the two readers give, KID and Regista. Neither reader names a game, so no disc can be pointed out.

## Related formats

- [KID BIP picture](../k/kid-bip.md): another picture of PlayStation 2 visual novels
- [CRI XTX texture](../c/cri-xtx.md): shares the ending `.spc`

## Technical specification

All numbers have the low byte first.

**Packing.** An `.spc` file is a u32 with the unpacked size and then LZSS data. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Start.** A file may begin with a list, 16 bytes for each part: a u32 with the start of the part and a u32 with its end, then 8 bytes whose meaning is not known. The list ends with zeroes. The parts are one picture each, such as the different mouths of a figure.

**Picture.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `LBG`, a space |
| 4 | 2 | width |
| 6 | 2 | height |
| 12 | 1 | kind of pixel: 0 = four bytes; 5 = one byte with a palette |
| 16 | | the pixels |

With kind 0 a pixel is R, G, B, alpha, and 128 is solid. With kind 5 a palette of 256 entries comes first, in the order of the PlayStation 2; the PS2 Visual Novel Tool writes this kind out, but says that it is not understood yet.

The two readers disagree on the order of the pixels:

- GARbro: upright strips, 126 pixels wide (the last is narrower), each stored from the top row to the bottom. If the file starts with a list, a few bytes follow each row of a strip: 8 if the end of the part is given as 0, otherwise a number worked out from the size.
- PS2 Visual Novel Tool: tiles of 128 x 128 pixels, row after row of tiles. A tile at the edge is narrower. The tool takes the pixels of kind 0 from the fixed place 32 for every picture in the file, so it can only be right for the first one.

Strips of 126 pixels with 8 more bytes for each row are 128 pixels wide, so both may be looking at the same tiles.

## Open questions and notes

- The makers of the format are not known. Neither reader gives a source for its description.

## Sources

- Date: no source
- [GARbro, `ImageLBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageLBG.cs)
- [`ImageSPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImageSPC.cs)
- [PS2 Visual Novel Tool, `regista.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/regista.gd)
