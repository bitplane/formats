---
id: zgs-zx-graphics-script
name: "ZGS (ZX Graphics Script)"
also_known_as: ["ZX Graphics Script"]
kinds: ["vector"]
extensions: ["zgs", "zgt", "zgp"]
mime_types: []
platforms: ["ZX Spectrum", "Web"]
developers: ["Bedazzle"]
first_released: "2026"
date_basis: "sourced: the [first version of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/CHANGELOG.md) was put in its repository on 2026-05-06"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# ZGS (ZX Graphics Script)

ZGS holds a picture for the ZX Spectrum as a list of drawing commands: dots, lines, rectangles, circles, filled shapes and text. It is meant for the pictures of adventure games, which have to be small. The editor is a web page in SpectraLab. It can also write a player in Z80 assembler, so that the pictures can be used in a game.

## How to recognise it

- A `.zgs` file starts with the letters `ZG` and a byte 01h.
- A `.zgt` file is text. Those written by the editor start with `; ZGS text format v1`.
- A `.zgp` file is JSON with `"type": "zgs-project"`.

## Versions and variants

- **Binary** (`.zgs`): one picture, ready to be drawn.
- **Text** (`.zgt`): the same commands as words. One line of the text becomes one command.
- **Project** (`.zgp`): several pictures as text, with pictures to trace over.
- A **packed** form of the binary is defined by a flag. The editor reads it but never writes it, and the player for the Spectrum doesn't know it.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab, ZGS editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/zgs_editor.js) (JavaScript) | reads and writes all three forms, shows them step by step |
| [ZGS player](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/zgs_asm_player.js) (Z80 assembler, written out by the same editor) | draws `.zgs` on a Spectrum |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md), chapter 28, on the editor and the list of commands
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/zgs_editor.js), with the player, the assembler and the disassembler

## Samples

- [showcase.zgs and showcase.zgt](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/examples) in the repository, the same scene in both forms.

## Original software

[SpectraLab](https://github.com/Bedazzle/SpectraLab), a free editor for ZX Spectrum pictures.

## Related formats

- [SCR](../s/scr-zx-spectrum.md), the picture that the commands draw
- [SpectraLab project](../s/spectralab-project.md), from the same program

## Technical specification

Numbers of two bytes have the low byte first.

**Header**

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | `ZG` |
| 2 | 1 | version, 1 |
| 3 | 1 | flags: bit 0 there are parts, bit 1 the scene is packed |
| 4 | 2 | size of the file |
| 6 | 2 | place of the parts, 0 if there are none |
| 8 | 2 | place of the scene |

**Parts.** One byte with their number, then for each a byte for the kind, two bytes for the length, and the data. The first part has number 0. There are two kinds:

- 0 is a small picture: width in units of 8 pixels, height in rows, then the rows from top to bottom. One bit is one pixel, highest bit on the left. Only set bits are drawn.
- 1 is a piece of script with the same commands as the scene.

**Screen.** The picture is 256 × 192 pixels in black, with one ink and one paper colour for each cell of 8 × 8. Places are given on a grid of 128 × 96 and are doubled for the screen. The first place is at the top left. All lengths and radii are doubled as well. The top bit of a coordinate is ignored.

A pen has a place and an attribute byte. The attribute has the ink in bits 0–2, the paper in bits 3–5 and bright in bit 6. It starts as 07h, white on black. Every drawn pixel gives its cell this attribute.

**Commands.** In the table, `x y` are two bytes for a place, `dx dy` two signed bytes counted from the pen, and `n` is a number of items. "At the pen" commands have no place of their own.

| Code | Bytes after it | What it does |
|---|---|---|
| 00–0F | | ink in bits 0–2, bright in bit 3 |
| 10–17 | | pattern for filling, 0–7 |
| 18 | | end |
| 19 | | flood fill at the pen |
| 1A | | dot at the pen |
| 1B | 1 | 0 sets pixels, 1 turns them over |
| 1C–1F | | nothing |
| 20–5F | | moves the pen: bits 3–5 of the code less 20h are dx + 4, bits 0–2 are dy + 4 |
| 60 | `x y` | moves the pen there |
| 61 | `dx dy` | moves the pen by this |
| 62 | `x y` | dot |
| 63 | n, then n × `x y` | dots |
| 64 | 1 | line from the pen; dx in the high four bits, dy in the low four, both signed |
| 65 | `dx dy` | line from the pen |
| 66 | n, then n × `dx dy` | joined lines from the pen |
| 67, 69 | signed length | level line, upright line from the pen |
| 68, 6A | `x y`, signed length | level line, upright line |
| 6B, 6C | `x y`, width, height | rectangle, outline or filled |
| 6D, 6E | width, height | the same at the pen |
| 6F, 70 | n, then n × (`x y`, width, height) | several, outline or filled |
| 71, 72 | n, `x y`, then n − 1 × `dx dy` | polygon, outline or filled. Each step counts from the corner before |
| 73, 74 | `x y`, radius | circle, outline or filled |
| 75, 76 | radius | the same at the pen |
| 77 | `x y` | flood fill |
| 78 | part, `x y` | draws a part there |
| 79 | part | draws a part at the pen |
| 7A | n, `dx dy`, length | repeats the commands in the next *length* bytes n times. The pen starts one step further each time |
| 7B | part | runs a part as if its commands stood here |
| 7C | 1 | paper in bits 3–5, bright in bit 6 |
| 7D | 1 | whole attribute byte |
| 7E | column, row, width, height, attribute | clears cells |
| 7F | | waits for a key |
| 80, 83, 86 | column, row | place for text with 32, 42 or 64 letters on a line |
| 81, 84, 87 | n, then n letters | text, for the same three widths |
| 82, 85, 88 | n, then n codes | shortened text, see below |
| 89, 8A | `x y`, two radii | ellipse, outline or filled |
| 8B, 8C | two radii | the same at the pen |

After a line the pen is at its end. After a rectangle, circle or ellipse with a place of its own it is at that place, and after a polygon at the first corner. A width of w covers 2w + 1 pixels, because both edges are drawn. Codes 78 and 79 put the pen back after a script part; 7B leaves it where the part ended. The colours, the pattern and the mode that a part sets stay as they are.

**Patterns.** Eight patterns of 8 × 8 pixels are built in: solid, three quarters, checker, a quarter, an eighth, level stripes, upright stripes, slanted. They are counted from the corner of the screen, so filled shapes side by side fit together. Bits that are 0 leave the pixel as it is. The flood fill stops at set pixels and gives all cells it reaches the attribute.

**Shortened text.** Code 0 starts a new line. 1–31 stand for whole words, 32–127 are letters, 128–223 are pairs and 224–255 groups of three letters. The lists are not in the file. The editor has one in small and one in capital letters and can load another, but a `.zgs` file doesn't say which one it needs. Such a list (`.zdict`) starts with three bytes for the number of pairs, threes and words. After them come the pairs, the threes, two bytes for the place of each word, counted from the first word, and the words, each ended by a zero.

**Packed scene.** Two bytes give the length of the unpacked data. After them, each control byte rules eight items, highest bit first. A 0 bit copies one byte. A 1 bit takes two bytes b0 and b1: go back b0 × 16 + (b1 ÷ 16) bytes in the output, where 1 is the last byte written, and copy (b1 and 15) + 3 bytes.

**Text form.** Each line is a command name with values separated by commas, for example `line_dmed 10, 3`. A `;` starts a remark. Parts stand between `.sub` and `.endsub`, or between `.sprite` and `.endsprite` with a `size` line and `db` lines. `.repeat` and `.endrepeat` surround repeated commands. In a polygon the text gives every corner as a place, not as a step.

**Project.** JSON with `version` (2), `type`, `name`, `activeScene`, `scenes` and, if used, `referenceImages`. A scene has a `name` and its `sourceText`. The pictures to trace over are data URLs, and a scene names its picture by number.

## Open questions and notes

- The Z80 player can do less than the editor. It looks up the kind of a part nowhere: 78 and 79 only work with pictures and 7B only with scripts. There is room for 16 parts.
- The Z80 player also keeps the state of a repeat in one place only. A repeat inside a repeat works in the editor but not there.
- The header has a version, but no reader does more than compare it with 1, and the Z80 player skips it.
- Other readers were searched for by name on GitHub. None was found.
- Still to find: a writer that uses the packed form

## Sources

- [ZGS player](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/zgs_asm_player.js)
- [Changes of SpectraLab](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/CHANGELOG.md)
- [SpectraLab help](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/SPECTRALAB_HELP.md)
- [Source of the editor](https://github.com/Bedazzle/SpectraLab/blob/12f1e017d8d941bcce4652d90f09a60ed0d9dde6/js/zgs_editor.js)
