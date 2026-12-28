---
id: kingdom-hearts-txa
name: "TXA texture animation (Kingdom Hearts)"
also_known_as: []
kinds: ["animation", "texture"]
extensions: ["txa"]
mime_types: []
platforms: ["PlayStation Portable", "Nintendo 3DS"]
developers: ["Square Enix"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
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

# TXA texture animation (Kingdom Hearts)

Small pictures that are pasted over a part of a model's texture, mostly to change the look of a face. The file is used in Kingdom Hearts Birth by Sleep.

## How to recognise it

Begins with the text `TXA` and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKh](https://github.com/OpenKH/OpenKh) (Windows) | takes the pictures out, with the model at hand |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenKh: TXA Format](https://openkh.dev/bbs/file/type/txa.html)
- OpenKh, [`Txa.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/Txa.cs): the reader

## Samples

None recorded yet.

## Original software

- [Kingdom Hearts Birth by Sleep](https://archive.org/details/kingdom-hearts-birth-by-sleep-usa-en-fr-es) (Square Enix, 2010, PlayStation Portable): the American disc
- [Kingdom Hearts Birth by Sleep Final Mix](https://archive.org/details/kingdom-hearts-birth-by-sleep-final-mix.-psp) (PlayStation Portable): the later Japanese edition
- [Kingdom Hearts 3D: Dream Drop Distance](https://archive.org/details/kingdom-hearts-3-ds-dream-drop-distance) (Nintendo 3DS), in Spanish

None of them was opened for this page.

## Related formats

- [L2D menu layout (Kingdom Hearts)](../k/kingdom-hearts-l2d.md): the menus of the same game

## Technical specification

The low byte comes first. Places count from the start of the file.

**Header** (16 bytes): `TXA` and 0, version 1 (2 bytes), number of groups (2), 8 unused bytes. The groups follow.

**Group** (56 bytes):

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | name |
| 0x10 | 24 | name of the texture to paste on |
| 0x28 | 4 | 0 |
| 0x2C | 2 | width of the pictures |
| 0x2E | 2 | height |
| 0x30 | 2 | number of animations |
| 0x32 | 2 | the animation that runs first |
| 0x34 | 4 | place of the animations |

**Animation** (24 bytes): name (16), a number that seems to be minus the number of frames (2), number of frames (2), place of the frames (4).

**Frame** (12 bytes): place of the pixels, or 0 for the texture as it is (4), two numbers that seem to give the time (2 each), 4 unused bytes.

The pixels have the format and the palette of the texture, so the model is needed to read them. In square pictures the reader finds them in blocks of 16 bytes by 8 rows.

## Open questions and notes

- The document and the reader are by the same project. A code search on GitHub in December 2026 found no other reader.
- The document has the height before the width. The table follows the reader.
- For the blocks, neither source is sure whether they go with square pictures or with those of the mouth.

## Sources

- Date: <https://en.wikipedia.org/wiki/Kingdom_Hearts_Birth_by_Sleep>
- [OpenKh: TXA Format](https://openkh.dev/bbs/file/type/txa.html)
- [`Txa.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/Txa.cs)
