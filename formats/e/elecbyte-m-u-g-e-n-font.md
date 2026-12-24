---
id: elecbyte-m-u-g-e-n-font
name: "Elecbyte M.U.G.E.N. font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "def"]
mime_types: []
platforms: ["DOS", "Windows", "Linux"]
developers: ["Elecbyte"]
first_released: "1999"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Elecbyte M.U.G.E.N. font

Fonts for M.U.G.E.N, a program for making fighting games. The older kind is one PCX picture with all letters in a row, followed by a text that says where each letter is.

## How to recognise it

`ElecbyteFnt` and a zero byte (the older kind)

## Versions and variants

- **`.fnt`:** picture and text in one file
- **`.def`:** a text file that names an [SFF file](../e/elecbyte-m-u-g-e-n-sff.md) or a TrueType font

## What opens it

| Program | What it does |
|---|---|
| [Ikemen GO](https://github.com/ikemen-engine/Ikemen-GO) (Go) | a free program for the same games; reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ikemen GO: `font.go`](https://github.com/ikemen-engine/Ikemen-GO/blob/f0e4b7f98c719aab155ba845447fae6147fcc831/src/font.go), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Elecbyte M.U.G.E.N. SFF](../e/elecbyte-m-u-g-e-n-sff.md): the pictures of the same program

## Technical specification

From the source of Ikemen GO, for `.fnt`. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `ElecbyteFnt` and a zero byte |
| 12 | 2 | version |
| 14 | 2 | version, second part |
| 16 | 4 | offset of the picture |
| 20 | 4 | length of the picture |
| 24 | 4 | offset of the text |
| 28 | 4 | length of the text |

**Picture.** A PCX file with 256 colours: a header of 128 bytes, the packed rows, and the palette in the last 768 bytes. Colour 0 is empty.

**Text.** It has sections, and `;` begins a remark.

- `[Def]` has the lines `Type`, `Size` (width, height), `Spacing` (across, down), `Colors` and `Offset`.
- `[Map]` has a line for each letter: the letter, or its number as `0x` and hexadecimal digits, then its x position and its width. Both may be missing. The width is then that of `Size`, and the position is where the letter before it ended.

**Colours.** One font can be shown in several sets of colours. `Colors`, rounded up to a multiple of 16, is the size of a set. The first set is at the end of the palette, the second just before it, and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Mugen (game engine)](https://en.wikipedia.org/wiki/Mugen_(game_engine))
- [Ikemen GO: `font.go`](https://github.com/ikemen-engine/Ikemen-GO/blob/f0e4b7f98c719aab155ba845447fae6147fcc831/src/font.go)
