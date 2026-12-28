---
id: saber-tcip-texture
name: "Saber Interactive TCIP texture (.pct, .tcip)"
also_known_as: ["TCIP", "Saber3D texture", "PICT"]
kinds: ["raster", "texture"]
extensions: ["pct", "tcip"]
mime_types: []
platforms: ["Windows", "Xbox 360"]
developers: ["Saber Interactive"]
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
needs: ["date", "samples", "documentation", "versions"]
---

# Saber Interactive TCIP texture (.pct, .tcip)

Textures of Saber Interactive's games, such as TimeShift, World War Z, Quake Champions, SnowRunner and the remastered pictures in Halo: Combat Evolved Anniversary. A file is a chain of small numbered parts with the size, the kind of pixels and the pixels, mostly in one of the BC block methods. It has nothing to do with [Apple's PICT](../p/pict.md) or with [the .pct textures of The Club](../t/the-club-pct.md).

## How to recognise it

The newer files start with the bytes `F0 00 0A 00 00 00` and then `TCIP`. In the files with the high byte first, for the Xbox 360, `PICT` stands at offset 8.

## Versions and variants

| Form | Used in | Difference |
|---|---|---|
| Newer | World War Z, SnowRunner, Quake Champions | parts for the lengths of all sizes and other parts before the pixels |
| Halo | Halo: Combat Evolved Anniversary | the same parts, but no table of sizes; the pixels start at 58 |
| Older | TimeShift | other part numbers for the width, the height and more; stored in `.s3dpak` files without an ending |
| Xbox 360 | Halo: Combat Evolved Anniversary | a fixed header with the high byte first; the pixels start at 4096 |

## What opens it

| Program | What it does |
|---|---|
| [SRPCT](https://github.com/Pieselka/SRPCT) | converts SnowRunner's `.pct` files to DDS and back |
| [Reclaimer](https://github.com/Gravemind2401/Reclaimer) | shows and exports the textures of the Halo games |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures of World War Z and TimeShift |
| [SnowRunner-Texture-Converter](https://github.com/Jcraft97/SnowRunner-Texture-Converter) | converts SnowRunner textures; its repository has a file with instructions for AI helpers (`AGENTS.md`), and some commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SRPCT, `SRPCT_Core.h`](https://github.com/Pieselka/SRPCT/blob/fc09defcf076280c3c30b8427725e50646bf87ea/src/SRPCT_Core.h) and its [README](https://github.com/Pieselka/SRPCT/blob/fc09defcf076280c3c30b8427725e50646bf87ea/README.md): the parts, the kinds of pixels and how a file is written. The author says that he isn't fully sure of his description
- [Reclaimer, `Texture.cs`](https://github.com/Gravemind2401/Reclaimer/blob/9779fde5a98177a6c6eb248d5e03a945ee7e6f41/Reclaimer.Blam/Saber3D/Halo1X/Texture.cs): the Halo files for Windows and Xbox 360 and the longest list of kinds
- [Game Extractor, `Viewer_ZIP_PK_PCT_TCIP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_PCT_TCIP.java): the files of World War Z
- [Game Extractor, `Viewer_S3DPAK_TCIP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_S3DPAK_TCIP.java): the older form of TimeShift
- [XeNTaX forum backup, "Quake Champions .PAK (Saber Engine)"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Quake%20Champions%20.PAK%20%28Saber%20Engine%29_16187.md): the files of Quake Champions and a closed converter for them

## Samples

None recorded yet.

## Original software

- [TimeShift, multiplayer demo](https://archive.org/details/Timeshift-MP-Demo_X360) (13 November 2007, Xbox 360): in German
- [TimeShift](https://archive.org/details/timeshift_xbox_360) (Xbox 360): the disc, in English
- [TimeShift, GOG version](https://archive.org/details/game-timeshift-2.0.0.3) (Windows)

## Related formats

None known.

## Technical specification

In the files for Windows, numbers have the low byte first. Each part is a 2-byte number, a 4-byte number with the place in the file where the part ends, and the contents.

**Newer form:**

| Offset | Part | Contents |
|---|---|---|
| 0 | 240, ends at 10 | `TCIP` at offset 6 |
| 10 | 258 or 256, ends at 32 | width at 16, height at 20, depth at 24, faces at 28 (1, or 6 for a cube); 4 bytes each |
| 32 | 242, ends at 42 | kind of pixels at 38, 4 bytes |
| 42 | 249, ends at 52 | number of sizes at 48, 4 bytes |
| 52 | 263 | for every size its place and its length, 4 bytes each, from offset 58 |
| | 260 | another place; what it is for isn't known |
| | 255 | the pixels start 6 bytes after the start of this part |
| end | 1 | the last 6 bytes: the number 1 and the length of the file |

In the Halo files part 255 stands at 52, so the pixels start at 58.

**Older form (TimeShift):** part 240 with `TCIP`, 241 with the width and the height, 242 with the kind of pixels, 249 with the number of sizes, 250, 251 and 252 with 0, 256 with one byte, 255 with the pixels and 1 at the end.

**Xbox 360 form:** the high byte comes first. `PICT` stands at 8, the width at 12, the height at 16, the number of pictures at 24, the kind of pixels at 32, and the pixels start at 4096.

**Kinds of pixels:**

| Number | Pixels |
|---|---|
| 0 | 32 bits: blue, green, red, opacity |
| 2 | red, green, blue |
| 3 | 8 bits grey |
| 5 | 16 bits, red highest, 5-6-5 |
| 10, 48 | grey and opacity, 8 bits each |
| 12, 13 | DXT1 (BC1) |
| 15 | DXT3 (BC2) |
| 17 | DXT5 (BC3) |
| 22 | 32 bits without opacity |
| 36 | BC5 |
| 37 | BC4 |
| 42 | one 32-bit floating-point number |
| 51, 52 | BC7 |
| 53 | two 16-bit floating-point numbers |
| 55 | one 16-bit number |
| 70, 73, 76, 79, 82, 90 | BC1, BC2, BC3, BC4, BC5 and 32 bits, only in the Halo files of the Master Chief Collection |

No reader knows all of them; the table joins their lists. The full-size picture comes first, the top row first. SRPCT says that the files for Windows are neither encrypted nor stored in another order of pixels.

## Open questions and notes

- For kind 15 Reclaimer has DXT3 and SRPCT BC3 (DXT5).
- For kind 0 Reclaimer and SRPCT have blue first. Game Extractor takes red first for TimeShift.
- For kind 22 in World War Z, Game Extractor reads red, green, blue and turned-round opacity, and for kinds 51 and 52 it exchanges red and blue. Reclaimer calls kind 22 X8R8G8B8.
- SRPCT reads the places as 8-byte numbers. That gives the same result only because the next number is 0.

## Sources

- Date: no source
- <https://en.wikipedia.org/wiki/TimeShift_%28video_game%29>
- <https://en.wikipedia.org/wiki/World_War_Z_%282019_video_game%29>
- <https://en.wikipedia.org/wiki/Halo:_Combat_Evolved_Anniversary>
- <https://en.wikipedia.org/wiki/Quake_Champions>
- [SRPCT, `SRPCT_Core.h`](https://github.com/Pieselka/SRPCT/blob/fc09defcf076280c3c30b8427725e50646bf87ea/src/SRPCT_Core.h)
- [README](https://github.com/Pieselka/SRPCT/blob/fc09defcf076280c3c30b8427725e50646bf87ea/README.md)
- [Reclaimer, `Texture.cs`](https://github.com/Gravemind2401/Reclaimer/blob/9779fde5a98177a6c6eb248d5e03a945ee7e6f41/Reclaimer.Blam/Saber3D/Halo1X/Texture.cs)
- [Game Extractor, `Viewer_ZIP_PK_PCT_TCIP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_PCT_TCIP.java)
- [Game Extractor, `Viewer_S3DPAK_TCIP.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_S3DPAK_TCIP.java)
- [XeNTaX forum backup, "Quake Champions .PAK (Saber Engine)"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Quake%20Champions%20.PAK%20%28Saber%20Engine%29_16187.md)
