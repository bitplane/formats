---
id: ikusabune-t32
name: "Ikusabune T32 picture"
also_known_as: ["T32", "T8aB", "T4aB", "T1aB", "T8aD", "T8aC", "T4aD", "T4aC", "T1aD", "T1aC"]
kinds: ["raster"]
extensions: ["t32"]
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

# Ikusabune T32 picture

A picture with opacity, cut into tiles, from games of the Japanese maker Broccoli. It has 32 or 16 bits per pixel. Files for consoles have the high byte first.

## How to recognise it

The first four bytes are the kind, as text: `T32 `, `4444`, `1555`, or `T8a`, `T4a`, `T1a` with a letter B, C or D behind.

## Versions and variants

| First bytes | Pixels | Byte order | Table of tiles at |
|---|---|---|---|
| `T32 ` | 8 bits per colour and opacity | low byte first | 0x20 |
| `4444` | 4 bits each | low byte first | 0x20 |
| `1555` | 5 bits per colour, 1 bit opacity | low byte first | 0x20 |
| `T8aB`, `T4aB`, `T1aB` | the same three | low byte first | 0x24 |
| `T8aC`, `T8aD`, `T4aC`, `T4aD`, `T1aC`, `T1aD` | the same three | high byte first | 0x2C |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds |
| [ProjectSylpheed](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/T32.cs) | reads and writes them; made for a game on the Xbox 360 |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows them; its README says that GPT-5 wrote it in imitation of GARbro |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [galaxyangel-rust, chapter 3](https://github.com/icey9527/galaxyangel-rust/blob/0a0e7fff4c5549d0dd135a5cedc066f5ad8f72bd/docs/03-%E5%9B%BE%E5%83%8F%E6%A0%BC%E5%BC%8F%E8%A7%84%E6%A0%BC.md): a description in Chinese; the author checked every tile of one release for Windows
- [GARbro, `ImageT32.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Broccoli/ImageT32.cs): all kinds
- [ProjectSylpheed, `T32.cs`](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/T32.cs): reading and writing

## Samples

None recorded yet.

## Original software

- [Galaxy Angel, trial edition](https://archive.org/details/broccoli_0001t), Windows, 2002
- [Galaxy Angel Moonlit Lovers, trial](https://archive.org/details/gaml-trial-dx), Windows, 2003
- [Galaxy Angel](https://archive.org/details/Nova_GalaxyAngel_JPN), four discs, Japanese
- [Project Sylpheed, prototype](https://archive.org/details/ProjectSylpheed20070404), Xbox 360, April 2007

None of them was opened for this page.

## Related formats

- [Ikusabune TBM picture](../i/ikusabune-tbm.md): the format for pictures without opacity

## Technical specification

**Header.** All numbers have 4 bytes, in the byte order of the kind.

| Offset | Meaning |
|---|---|
| 0x00 | kind |
| 0x04 | status |
| 0x08 | priority |
| 0x0C | x, signed |
| 0x10 | y, signed |
| 0x14 | width |
| 0x18 | height |
| 0x1C | number of tiles |
| 0x20 | placement; only in kinds with the table at 0x24 or 0x2C |
| 0x24, 0x28 | width and height of the screen the picture is made for; only with the table at 0x2C |

**Tiles.** The table has the place of each tile in the file. A tile starts with its x, y, width and height, 4 bytes each and signed. The pixels follow, the top row first, with each row filled up to a multiple of 4 bytes. Most tiles are at most 256 × 256 pixels, but the numbers in the tile count: some are smaller by 1 to 3 pixels at the edges. In files for consoles the number of tiles can be 0. Then the whole picture stands at 0x2C as one block.

**Pixels.**

- 32 bits: blue, green, red, opacity; in files for consoles opacity, red, green, blue.
- `4444`: from the highest bits down: opacity, red, green, blue, 4 bits each.
- `1555`: from the highest bit down: opacity 1 bit, red, green, blue 5 bits each.

There is no palette. The picture itself isn't packed. The archives of these games (`IPF `) pack whole files.

## Open questions and notes

- The names of the fields up to 0x28 come from the Chinese description and from ProjectSylpheed.
- The Chinese description once writes `5551` for the kind with one bit of opacity, but gives the same order of bits as the others.

## Sources

- Date: no source
- [galaxyangel-rust, chapter 3](https://github.com/icey9527/galaxyangel-rust/blob/0a0e7fff4c5549d0dd135a5cedc066f5ad8f72bd/docs/03-%E5%9B%BE%E5%83%8F%E6%A0%BC%E5%BC%8F%E8%A7%84%E6%A0%BC.md)
- [GARbro, `ImageT32.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Broccoli/ImageT32.cs)
- [ProjectSylpheed, `T32.cs`](https://github.com/icey9527/ProjectSylpheed/blob/c57447fb9e4bb4e9a01b95fb4c71cd9c92fc6f18/Transformer/T32.cs)
