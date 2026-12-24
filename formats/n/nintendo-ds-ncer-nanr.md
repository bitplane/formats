---
id: nintendo-ds-ncer-nanr
name: "Nintendo DS cells and cell animations (NCER, NANR)"
also_known_as: ["Nitro Cell Resource", "Nitro Animation Resource", "NMCR", "NMAR"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["ncer", "nanr", "nmcr", "nmar"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: "2004"
date_basis: "sourced limit: the year the console came out"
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

# Nintendo DS cells and cell animations (NCER, NANR)

Figures and their movements in Nintendo DS games. `NCER` puts figures together from the tiles of an [NCGR file](../n/nintendo-ds-ncgr-nclr-nscr.md). Each such figure is a "cell". `NANR` shows the cells one after another.

## How to recognise it

The letters of the name are written backwards:

| Extension | Begins with | First block |
|---|---|---|
| `.ncer` | `RECN` | `KBEC` |
| `.nanr` | `RNAN` | `KNBA` |
| `.nmcr` | `RCMN` | `KBCM` |
| `.nmar` | `RAMN` | `KNBA` |

## Versions and variants

`NMCR` puts several moving cells together in a larger figure, and `NMAR` moves those figures. Files from an old version of Nintendo's tools give the length of a block without its first 8 bytes.

## What opens it

| Program | What it does |
|---|---|
| [NitroPaint](https://github.com/Garhoogin/NitroPaint) (Windows) | shows and changes cells and animations |
| [TinkeDSi](https://github.com/R-YaTian/TinkeDSi) (Windows) | shows them, together with the tiles and colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GBATEK: DS Files - 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm), by Martin Korth: all four files
- NitroPaint: [`NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c), [`NitroAnim.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroAnim.c), [`NitroAnim.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroAnim.h), [`NitroMultiCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroMultiCell.c), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the tiles and colours
- [Nintendo DS font (NFTR)](../n/nintendo-nitro-font.md): fonts for the same console
- [NITRO-CHARACTER files (NCG, NCL, NSC, NCE)](../n/nintendo-ds-nccg.md): the same graphics in the development system

## Technical specification

Numbers have the low byte first.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 2 | FEFF hex, the byte order |
| 6 | 2 | version, 100 hex |
| 8 | 4 | length of the file |
| 12 | 2 | length of the header, 16 |
| 14 | 2 | number of blocks |

A block begins with its name (4 bytes) and its length (4 bytes, with these 8). All places below are counted from the end of these 8 bytes.

**Cells: block `KBEC`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of cells |
| 2 | 2 | bit 0: each cell has the size of a box around it |
| 4 | 4 | place of the list of cells, 24 |
| 8 | 4 | how tiles are counted: 0 to 3 for steps of 32, 64, 128 or 256 bytes, 4 for tiles in a square sheet |
| 12 | 4 | place of a list for loading the tiles bit by bit, or 0 |
| 16 | 4 | 0 |
| 20 | 4 | place of extra data of the game, or 0 |

Each cell has 8 or 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of parts |
| 2 | 2 | flags |
| 4 | 4 | place of its parts, counted from the end of the list of cells |
| 8 | 8 | only with a box: greatest x, greatest y, smallest x, smallest y, with sign |

A part has 6 bytes in the form that the console uses for its figures. These are three numbers:

| Number | Bits | Meaning |
|---|---|---|
| 1 | 0–7 | y, with sign |
| 1 | 8 | 1: can be turned and scaled |
| 1 | 9 | with bit 8: double space for it; without: not shown |
| 1 | 10–11 | 0 normal, 1 half clear, 2 a mask |
| 1 | 12 | mosaic |
| 1 | 13 | 0: 16 colours, 1: 256 colours |
| 1 | 14–15 | shape: 0 square, 1 wide, 2 high |
| 2 | 0–8 | x, with sign |
| 2 | 12, 13 | without turning: mirrored left to right, upside down |
| 2 | 14–15 | size |
| 3 | 0–9 | first tile |
| 3 | 10–11 | which one lies on top: 0 is highest |
| 3 | 12–15 | number of the group of 16 colours |

| Size | Square | Wide | High |
|---|---|---|---|
| 0 | 8×8 | 16×8 | 8×16 |
| 1 | 16×16 | 32×8 | 8×32 |
| 2 | 32×32 | 32×16 | 16×32 |
| 3 | 64×64 | 64×32 | 32×64 |

**Animations: block `KNBA`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of animations |
| 2 | 2 | number of steps in all of them |
| 4 | 4 | place of the list of animations, 24 |
| 8 | 4 | place of the list of steps |
| 12 | 4 | place of the values |
| 16 | 8 | 0 |

| Animation: offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of steps |
| 2 | 2 | step to go back to when it repeats |
| 4 | 2 | kind of values: 0, 1 or 2 |
| 6 | 2 | what it moves: 1 cells, 2 figures of an `NMCR` |
| 8 | 4 | 1 forwards, 2 forwards again and again, 3 there and back, 4 there and back again and again |
| 12 | 4 | place of its steps, counted from the list of steps |

A step has 8 bytes: the place of its values (4 bytes, counted from the start of the values), how long it is shown in sixtieths of a second (2 bytes), and 2 bytes without a meaning. Several steps can use the same values:

| Kind | Bytes | Meaning |
|---|---|---|
| 0 | 2 | number of the cell |
| 1 | 16 | number of the cell (2), angle (2; 65,536 is a full turn), scale across and down (4 each; 4096 is the normal size), x and y (2 each) |
| 2 | 8 | number of the cell (2), nothing (2), x and y (2 each) |

**Names.** The block `LBAL` has the place of a name for each animation (4 bytes, counted from the end of these places) and then the names, each with a zero at its end. The block `TXEU` has one number, 0 or 1, whose meaning isn't known.

**Larger figures: block `KBCM`.** It has the number of figures at 0 (2 bytes), the place of the list of figures at 4 and that of their parts at 8. A figure has 8 bytes: number of parts (2), number of animations (2) and the place of its parts (4). A part has 8 bytes: number of an animation in the `NANR` file, x, y, and flags.

## Open questions and notes

- NitroPaint calls modes 3 and 4 "backward" and "backward loop", and draws them as a way there and back. GBATEK doesn't know their meaning.
- The extra data in cells of some games starts with `TACU` and has a 4-byte number for each cell.

## Sources

- [TinkeDSi, `NANR.cs`](https://github.com/R-YaTian/TinkeDSi/blob/1832b45f8651b45d48fea3f8dc7f81e40318d40b/Plugins/Images/Images/NANR.cs)
- [GBATEK: OBJ attributes](https://problemkaputt.de/gbatek-lcd-obj-oam-attributes.htm): the bits of a part
- Date: <https://en.wikipedia.org/wiki/Nintendo_DS>
- [GBATEK: DS Files - 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
- [`NitroCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroCell.c)
- [`NitroAnim.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroAnim.c)
- [`NitroAnim.h`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroAnim.h)
- [`NitroMultiCell.c`](https://github.com/Garhoogin/NitroPaint/blob/209d4776dd79e7b7f9276fab9d8b347b643eeba7/NitroPaint/object/NitroMultiCell.c)
