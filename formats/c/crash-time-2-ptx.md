---
id: crash-time-2-ptx
name: "Crash Time 2 PTX texture"
also_known_as: ["PTX"]
kinds: ["raster", "texture"]
extensions: ["ptx"]
mime_types: []
platforms: ["Windows"]
developers: ["Synetic"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Crash Time 2 PTX texture

Textures of the racing game Crash Time 2. A header of 24 bytes comes before DXT blocks or plain pixels.

## How to recognise it

The first number is 8193 (`01 20 00 00`) or 6145 (`01 18 00 00`). The number at offset 16 is the length of the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the texture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_PTX_CrashTime2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PTX_CrashTime2.java): the header and the three kinds of pixels

## Samples

The folder of the [installed game](https://archive.org/details/cobra-11-burning-wheels) has many `.ptx` files, by its list, such as `Autos/Alligator/Textures/Car.ptx`. It was not opened for this page.

## Original software

Crash Time II is the English name of Alarm für Cobra 11: Burning Wheels.

- [Cobra 11: Burning Wheels](https://archive.org/details/cobra-11-burning-wheels) (Windows, the installed game; it needs the CD to play)
- [Crash Time 2](https://archive.org/details/info_20230205crash-time-2-pal-god-eng) (Xbox 360, European version)

None of them was opened for this page.

## Related formats

- [PopCap PTX texture](../p/popcap-ptx.md): a different format with the same ending
- [Ptex](../p/ptex.md): another one

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 8193 or 6145; the meaning isn't known |
| 4 | width |
| 8 | height |
| 12 | not known |
| 16 | length of the pixels |
| 20 | not known |
| 24 | pixels |

No field that names the pixel format is known. The reader works it out from the length:

| Length | Pixels |
|---|---|
| width × height | DXT5 |
| half of that | DXT1 |
| four times that | blue, green, red, opacity |

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Synetic>
- [Game Extractor, `Viewer_PTX_CrashTime2.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PTX_CrashTime2.java)
