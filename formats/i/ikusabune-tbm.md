---
id: ikusabune-tbm
name: "Ikusabune TBM picture"
also_known_as: ["TBM", "TBMB", "TBMC", "TBMD"]
kinds: ["raster"]
extensions: ["tbm"]
mime_types: []
platforms: ["Windows", "Xbox 360"]
developers: ["Broccoli", "Ikusabune"]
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

# Ikusabune TBM picture

A picture without opacity, cut into tiles, from games of the Japanese maker Broccoli. It is used for backgrounds and other full pictures.

## How to recognise it

The file starts with `TBM ` (with a space), `TBMB`, `TBMC` or `TBMD`.

## Versions and variants

| First bytes | Byte order | Table of tiles at |
|---|---|---|
| `TBM ` | low byte first | 0x28 |
| `TBMB` | low byte first | 0x2C |
| `TBMC`, `TBMD` | high byte first | 0x34 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [ProjectSylpheed](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/TBM.cs) | reads and writes them; made for a game on the Xbox 360 |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows them; its README says that GPT-5 wrote it in imitation of GARbro |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [galaxyangel-rust, chapter 3](https://github.com/icey9527/galaxyangel-rust/blob/0a0e7fff4c5549d0dd135a5cedc066f5ad8f72bd/docs/03-%E5%9B%BE%E5%83%8F%E6%A0%BC%E5%BC%8F%E8%A7%84%E6%A0%BC.md): a description in Chinese; the author checked 752 files of one release for Windows
- [GARbro, `ImageTbm.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Broccoli/ImageTbm.cs): all kinds
- [ProjectSylpheed, `TBM.cs`](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/TBM.cs): reading and writing

## Samples

None recorded yet.

## Original software

- [Galaxy Angel, trial edition](https://archive.org/details/broccoli_0001t), Windows, 2002
- [Galaxy Angel Moonlit Lovers, trial](https://archive.org/details/gaml-trial-dx), Windows, 2003
- [Galaxy Angel](https://archive.org/details/Nova_GalaxyAngel_JPN), four discs, Japanese
- [Project Sylpheed, prototype](https://archive.org/details/ProjectSylpheed20070404), Xbox 360, April 2007

None of them was opened for this page.

## Related formats

- [Ikusabune T32 picture](../i/ikusabune-t32.md): the format with opacity; it has the same header up to 0x1C and the same tiles

## Technical specification

**Header.** The first 32 bytes are the same as in [Ikusabune T32 picture](../i/ikusabune-t32.md): kind, status, priority, x, y, width, height, number of tiles. Then:

| Offset | Meaning |
|---|---|
| 0x20 | bits per pixel: 16 or 24, in files for consoles 24 or 32 |
| 0x24 | number of palettes; 0 in all files that were checked |
| 0x28 | placement (`TBMB`, `TBMC`, `TBMD`) |
| 0x2C, 0x30 | width and height of the screen the picture is made for (`TBMC`, `TBMD`) |

After the header comes the table with the place of each tile. In files for consoles, 4 bytes for each palette stand after the table.

**Tiles** work as in [Ikusabune T32 picture](../i/ikusabune-t32.md): x, y, width, height, then the rows from the top, filled up to a multiple of 4 bytes.

**Pixels.**

- 24 bits: blue, green, red.
- 32 bits: blue, green, red, opacity, in this order of bytes also where numbers have the high byte first.
- 16 bits: red in bits 11 to 15, green in 6 to 10. For blue, GARbro takes bits 0 to 4 and the Chinese description bits 1 to 5.

## Open questions and notes

- The Chinese description places the opacity of 16-bit pictures in bit 15, though it gives this bit to red as well. GARbro reads no opacity.
- The two readers don't agree on blue in 16-bit pictures. In GARbro bit 5 is left over, in the description bit 0. If GARbro is right, the layout may be the usual 5, 6 and 5 bits, and bit 5 the lowest bit of green.

## Sources

- Date: no source
- [galaxyangel-rust, chapter 3](https://github.com/icey9527/galaxyangel-rust/blob/0a0e7fff4c5549d0dd135a5cedc066f5ad8f72bd/docs/03-%E5%9B%BE%E5%83%8F%E6%A0%BC%E5%BC%8F%E8%A7%84%E6%A0%BC.md)
- [GARbro, `ImageTbm.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Broccoli/ImageTbm.cs)
- [ProjectSylpheed, `TBM.cs`](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/TBM.cs)
