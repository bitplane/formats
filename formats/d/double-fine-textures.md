---
id: double-fine-textures
name: "Double Fine textures"
also_known_as: ["TEX", "rtxT", "MXT5", "FTX1", "FTX2"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["tex", "texture", "dxt", "ftx"]
mime_types: []
platforms: ["Windows"]
developers: ["Double Fine Productions"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Double Fine textures

Several small formats for textures from games of Double Fine: Brütal Legend, Broken Age, Day of the Tentacle Remastered and Full Throttle Remastered. All of them are DXT blocks behind a short header, mostly packed with Deflate.

## How to recognise it

| First bytes | Game |
|---|---|
| `TEX ` | Broken Age |
| `MXT5` | Day of the Tentacle Remastered |
| `DXT5`, `DXT1` | Full Throttle Remastered |
| `FTX1`, `FTX2` | fonts of Day of the Tentacle Remastered |
| `rtxT` at offset 28, 32 or 40 | Brütal Legend |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |
| [DoubleFine Explorer](https://github.com/bgbennyboy/DoubleFine-Explorer) | opens the archives of the games, shows textures and fonts and saves them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PCK_5_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PCK_5_TEX_TEX.java) and [`Viewer_DATA_KAPL_DXT_DXT5`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DATA_KAPL_DXT_DXT5.java) and [`Viewer_P_DFPF_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P_DFPF_TEXTURE.java)
- DoubleFine Explorer: [`uDFExplorer_Base.pas`](https://github.com/bgbennyboy/DoubleFine-Explorer/blob/402efc36507a2d6e148c3a4f64e783185b1b88c4/uDFExplorer_Base.pas)

## Samples

None recorded yet.

## Original software

- [Brütal Legend at Steam](https://store.steampowered.com/app/225260/Brutal_Legend/), for sale
- [Brütal Legend, demo](https://archive.org/details/brutal-legend-demo-xbox-360), for the Xbox 360
- [Broken Age at Steam](https://store.steampowered.com/app/232790/Broken_Age/), for sale
- [Broken Age 2.2.2](https://archive.org/details/ouya_com.doublefine.dfa_2.2.2), 2015, for the OUYA console
- [Day of the Tentacle Remastered at Steam](https://store.steampowered.com/app/388210/Day_of_the_Tentacle_Remastered/), for sale
- [Full Throttle Remastered at Steam](https://store.steampowered.com/app/228360/Full_Throttle_Remastered/), for sale

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**TEX**, header of 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEX ` |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | number of sizes |
| 9 | 1 | 3 for DXT1, 5 for DXT5 |
| 10 | 2 | not known |
| 12 | 4 | packed length of the first picture |
| 16 | 4 | unpacked length of the first picture |
| 20 | 4 | packed length of the second picture |
| 24 | 4 | unpacked length of the second picture |
| 28 | 4 | not known |

The first picture is a smaller version, usually half as wide and high; the second has the size from the header. Either can be missing, and its lengths are then 0. If the packed and the unpacked length are the same, the picture is plain; else it is packed with Deflate without a zlib header. The second picture can have smaller sizes after it.

**MXT5**: the 4 letters, width, height and an unknown number, 4 bytes each. From offset 16 on comes a gzip stream with DXT5 blocks of the picture and its smaller sizes. The colours aren't red, green and blue but brightness and two colour differences (YCoCg), and have to be changed back after unpacking.

**DXT5 and DXT1**: the 4 letters, width and height, 4 bytes each. From offset 12 on comes a Deflate stream without a zlib header. The colours are the usual ones.

**FTX1 and FTX2**: the 4 letters, width and height (2 bytes each), the unpacked length and an unknown number (4 bytes each). From offset 16 on comes a gzip stream: one grey byte per pixel for `FTX1`, and for `FTX2` 2 bytes per pixel with 5 bits for each colour and the highest bit for opacity.

**Brütal Legend**: a header of its own and then a complete [DDS](../d/directdraw-surface.md) file. It starts right after the letters `rtxT` and 4 more bytes. In the oldest kind there are no such letters, and the DDS file starts at offset 68.

## Open questions and notes

- For `TEX`, the bytes at 8 and 9 come from Game Extractor. DoubleFine Explorer finds out from the unpacked length whether it is DXT1 or DXT5.
- The readers disagree about when to halve width and height. DoubleFine Explorer does it when it uses the first picture and that is too short for the full size. Game Extractor does it when the number of sizes is larger than 1.
- DoubleFine Explorer can also read `MXT5` pictures inside the costume files of Day of the Tentacle Remastered. It looks for the letters.

## Sources

- Date: <https://en.wikipedia.org/wiki/Br%C3%BCtal_Legend>
- [`Viewer_PCK_5_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PCK_5_TEX_TEX.java)
- [`Viewer_DATA_KAPL_DXT_DXT5`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DATA_KAPL_DXT_DXT5.java)
- [`Viewer_P_DFPF_TEXTURE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_P_DFPF_TEXTURE.java)
- [`uDFExplorer_Base.pas`](https://github.com/bgbennyboy/DoubleFine-Explorer/blob/402efc36507a2d6e148c3a4f64e783185b1b88c4/uDFExplorer_Base.pas)
