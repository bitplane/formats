---
id: kingdom-hearts-2-sequence
name: "Kingdom Hearts II layout and sequence (LAD, SED)"
also_known_as: ["2LD", "2DD", "LAYD", "SEQD"]
kinds: ["animation"]
extensions: ["2ld", "2dd", "lad", "sed"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Square Enix"]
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

# Kingdom Hearts II layout and sequence (LAD, SED)

Moving menus, signs and title screens of Kingdom Hearts II. A sequence cuts sprites out of an [IMGD picture](../k/kingdom-hearts-2-imgd.md), puts them together and moves, turns, scales and colours them. A layout says when and where on the screen sequences are shown.

## How to recognise it

`SEQD` for a sequence, `LAYD` for a layout. The files `.2dd` and `.2ld` are packages that begin with `BAR` and the byte `01`. They hold the sequence or the layout together with its pictures.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKH](https://github.com/OpenKH/OpenKh) (Windows) | shows and changes both |
| [OpenKH's command line tool](https://github.com/OpenKH/OpenKh) | reads layouts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenKH: 2D animation system](https://openkh.dev/kh2/file/type/2ld.html)
- [OpenKH: BAR packages](https://openkh.dev/kh2/file/type/bar.html)
- OpenKH: [`Sequence.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Sequence.cs), [`Layout.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Layout.cs), source of a reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [IMGD picture (Kingdom Hearts II)](../k/kingdom-hearts-2-imgd.md): the pictures
- [L2D menu layout (Kingdom Hearts)](../k/kingdom-hearts-l2d.md): the same kind of file in other games of the series

## Technical specification

From the source of OpenKH. Numbers have the low byte first and 4 bytes, unless noted.

**Package (`BAR`).** `BAR` and the byte `01`, the number of files, 0, and a number that doesn't matter here. Then 16 bytes for each file: kind (2 bytes), a flag (2 bytes), name (4 bytes), place and length. The kinds are 24 for one picture (IMGD), 25 for a sequence, 28 for a layout and 29 for several pictures (IMGZ).

**Sequence**

| Offset | Meaning |
|---|---|
| 0 | `SEQD` |
| 4 | 256 |
| 8 | number and place of the sprites |
| 16 | number and place of the parts |
| 24 | number and place of the groups of parts |
| 32 | number and place of the animations |
| 40 | number and place of the groups of animations |

*Sprite* (44 bytes): a number that isn't used; left, top, right and bottom in the picture; how fast the picture moves inside the sprite, across and down (floating point); and four colours, for the left, top, right and bottom corner.

*Part* (20 bytes): left, top, right and bottom of the place where it is drawn, and the number of the sprite.

*Group of parts* (4 bytes): first part and number of parts, 2 bytes each.

*Animation* (144 bytes). Most values come in pairs, for the start and the end:

| Offset | Meaning |
|---|---|
| 0 | flags |
| 4 | group of parts |
| 8 | first and last frame |
| 16 | x and y: start and end of x, start and end of y |
| 32 | the same for the centre of turning |
| 48 | angles around x, y and z (floating point) |
| 72 | scale, scale across, scale down (floating point) |
| 96 | curve: x and y at the start, x and y at the end (floating point) |
| 112 | bouncing: across, down (floating point) |
| 128 | how often it bounces across and down, 2 bytes each |
| 132 | how colours are mixed with what is behind |
| 136 | colour at the start and at the end |

Colours have one byte each for red, green, blue and alpha, and 128 stands for full.

| Flag (hex) | Meaning when it is set |
|---|---|
| 1 | values change evenly; without it they start and end slowly |
| 10 | no bouncing |
| 20 | no turning |
| 40 | no scaling |
| 80 | the colour stays as at the start |
| 400 | no colouring |
| 1000 | x and y stay as at the start |
| 4000 | the centre of turning isn't used |

*Group of animations* (36 bytes): first animation, number of animations, 1 if it doesn't repeat, and a number not known (2 bytes each); first and last frame of the part that repeats; and five numbers that say where the game puts text and other things.

**Layout**

| Offset | Meaning |
|---|---|
| 0 | `LAYD` |
| 4 | 256 |
| 8 | number and place of the entries |
| 16 | number and place of the groups |
| 24 | number of sequences, and place of a list with the place of each |

*Entry* (24 bytes): picture in the IMGZ file, sequence, group of animations, the frame when it begins, x and y.

*Group* (20 bytes): first entry and number of entries (2 bytes each), and four numbers not known.

The sequences follow in the same file.

## Open questions and notes

OpenKH reads another number at offset 48 of a sequence, a switch for moving pictures inside sprites. When OpenKH writes a file, the first sprite begins at the same place, so its first number and the switch are the same bytes.

## Sources

- Date: no source
- [OpenKH: 2D animation system](https://openkh.dev/kh2/file/type/2ld.html)
- [OpenKH: BAR packages](https://openkh.dev/kh2/file/type/bar.html)
- [`Sequence.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Sequence.cs)
- [`Layout.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Layout.cs)
