---
id: metal-gear-solid-vp3
name: "Metal Gear Solid: The Twin Snakes film"
also_known_as: ["Metal Gear Solid VP3", "MGSTS"]
kinds: ["video"]
extensions: ["vp3"]
mime_types: []
platforms: ["GameCube"]
developers: ["Konami Computer Entertainment Japan", "Silicon Knights"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Metal Gear Solid: The Twin Snakes film

A film of the GameCube game Metal Gear Solid: The Twin Snakes. It is a thin wrapper around pictures in VP3.

## How to recognise it

The numbers 14 at 0, 80 at 4 and 52 at 12, high byte first.

## Versions and variants

- None known

## What opens it

| Program | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | plays and converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- FFmpeg, [`mgsts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mgsts.c): reader
- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/MgsVp3/SPEC.md): description

## Samples

None recorded yet.

## Original software

- [Metal Gear Solid: The Twin Snakes](https://archive.org/details/metal-gear-solid-the-twin-snakes-gamecube), GameCube
- [Metal Gear Solid: The Twin Snakes](https://archive.org/details/metal-gear-solid-the-twin-snakes-ggspa-4), GameCube, Europe, 2004
- [Metal Gear Solid: The Twin Snakes](https://archive.org/details/metal-gear-solid-the-twin-snakes-usa-disc-1-disc-2.-7z), GameCube, USA, both discs

None of them was opened for this page.

## Related formats

- [On2 VP3](../v/vp3-video.md), the code of the pictures

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 14 |
| 4 | 4 | size of this head, 80 |
| 8 | 4 | unknown |
| 12 | 4 | size of the data, 52 |
| 16 | 12 | unknown |
| 28 | 4 | number of pictures |
| 32 | 4 | pictures in a second, floating point |
| 36 | 4 | width |
| 40 | 4 | height |
| 44 | 12 | unknown |
| 56 | 4 | name of the packing turned around, `13PV` for VP31 |
| 60 | 20 | unknown |

**Picture:** 14 (4), size of the block with this head and filling (4), unknown (4), size of the picture (4), a picture in VP3, filling. The picture is a key picture if the highest bit of its first byte is 0.

## Open questions and notes

- PNGCrushCS mostly follows FFmpeg. It says that a public description has number and rate of the pictures the other way round.

## Sources

- Date, makers: [Wikipedia: The Twin Snakes](https://en.wikipedia.org/wiki/Metal_Gear_Solid:_The_Twin_Snakes)
- [`mgsts.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/mgsts.c)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/MgsVp3/SPEC.md)
