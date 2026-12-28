---
id: fallout-tactics-spr
name: "Fallout Tactics sprite"
also_known_as: ["SPR"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Micro Forté"]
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

# Fallout Tactics sprite

The moving figures and objects of the game Fallout Tactics. A sprite holds named sequences and, for each frame and direction, up to four layers of [ZAR pictures](../f/fallout-tactics-zar.md).

## How to recognise it

The file starts with the eight letters `<sprite>` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Fallout Tactics Map Editor](https://github.com/luboshorak/fallout-tactics-map-editor) (Windows, C#) | shows them |
| [bethesda-multitool](https://github.com/slfx77/bethesda-multitool) (C#, written with the help of AI) | reads them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md), description of the game's formats, written with the help of AI
- [SprFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Spr/SprFile.cs), reader in the map editor

## Samples

None recorded yet.

## Original software

- [Fallout Tactics, demo](https://archive.org/details/FalloutTacticsDemo): 2001, `FalloutTacticsDemo.exe` (120,626,176 bytes)
- [Fallout Tactics, multiplayer demo](https://archive.org/details/ftmulti-demo): 2001, `FTMultiDemo.zip` (131,404,883 bytes)
- [Fallout Tactics, USA](https://archive.org/details/fallout-tactics-brotherhood-of-steel-usa-pc-original): March 2001, images of the three discs
- [Fallout Tactics on Steam](https://store.steampowered.com/app/38420/): sold for Windows

The files are not visible in the file lists.

## Related formats

- [Fallout Tactics picture (ZAR)](../f/fallout-tactics-zar.md): the pictures inside
- [Fallout FRM animation](../f/fallout-frm.md): the moving pictures of the first two Fallout games

## Technical specification

Mainly from the description, with the map editor's reader beside it. Numbers are little-endian. A string is a 32-bit length and the letters.

**Start:**

| Size | Meaning |
|---|---|
| 9 | `<sprite>` and 0 |
| 2 | `4` and 0 |
| 3 | size in the game world: z, y, x |
| 8 | offset x and y, 32 bits each |
| 3 | not known |
| 4 | number of sequences |

**A sequence:** 16-bit count, 16-bit number of unknown meaning, that count of 16-bit frame numbers, 4 more bytes for each of them, the name, and a 16-bit number of the collection it uses. Negative numbers in place of a frame are commands: −2 wait, −3 speed, −4 repeat, −5 jump, −6 start of a second sequence, −40 and −41 left and right footstep, −42 fire, −43 release, −44 sound, −45 pick up. Some of them take the next entries as their values.

**Collections:** their number, then for each one:

| Size | Meaning |
|---|---|
| 10 | `<spranim>` and 0 |
| 2 | `1` and 0 |
| 4 | offset of the pictures from the start of the file |
| | name |
| 4 | number of frames |
| 4 | number of directions |
| 16 each | rectangle for each frame and direction, four 32-bit numbers |

**Pictures of a collection:** `<spranim_img>`, 0, version `1` or `2`, 0. In version `2` the size after unpacking and zlib data follow; in version `1` the data are plain. Inside there are four palettes, one per layer, each with a 32-bit count and colours of 4 bytes. Then each picture starts with a byte that tells whether it is there. If it is 1, its place follows, x and y, counted from the corner of the frame's rectangle, and then a ZAR without a palette. The description calls the layers base, skin, hair and "tcol".

In version `1` the layers change fastest, then the directions, then the frames. In version `2` the frames change fastest, then the directions, then the layers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [fallout-tactics.md](https://github.com/slfx77/bethesda-multitool/blob/91f0b691577a36f71be455e1bd9e4ec927d4015a/docs/formats/reference/fallout-tactics.md)
- [SprFile.cs](https://github.com/luboshorak/fallout-tactics-map-editor/blob/8776c57e16c23a0eb9e8a7d397540f252a29abf1/FTFormats/Spr/SprFile.cs)
