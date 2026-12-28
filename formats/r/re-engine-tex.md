---
id: re-engine-tex
name: "RE Engine TEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Capcom"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the demo"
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

# RE Engine TEX texture

Textures of Capcom's RE Engine, used since Resident Evil 7. The file has the pictures in all sizes, and the number of the version differs from game to game.

## How to recognise it

The file starts with `TEX` and a zero, then the version. [MT Framework TEX](../c/capcom-mt-framework-tex.md), the format of Capcom's older engine, starts the same way but goes on differently.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows textures with version 30, from Capcom Arcade Stadium |
| [RE Mesh Editor](https://github.com/NSACloud/RE-Mesh-Editor) | an add-on for Blender that reads and writes the textures of many games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_PAK_KPKA_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_KPKA_TEX_TEX.java)
- RE Mesh Editor: [`file_re_tex.py`](https://github.com/NSACloud/RE-Mesh-Editor/blob/622daa75b41ec622c3444ecb44ef31a651692687/modules/tex/file_re_tex.py)

## Samples

None recorded yet.

## Original software

- [Resident Evil 7 Teaser: Beginning Hour](https://archive.org/details/resident-evil-7-biohazard-demo) (Windows, demo, December 2016), also at [Steam](https://store.steampowered.com/app/530620/)
- [Resident Evil 7 Biohazard](https://store.steampowered.com/app/418370/) at Steam (Windows, 2017)

## Related formats

- [MT Framework TEX](../c/capcom-mt-framework-tex.md): the textures of the engine before this one

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEX` and a zero |
| 4 | 4 | version |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | depth |
| 14 | 1 | number of pictures |
| 15 | 1 | number of sizes, times 16 |
| 16 | 4 | kind of pixels, a DXGI number |
| 20 | 4 | order of the pixels; −1 for plain rows |
| 24 | 4 | mark for cube textures |
| 28 | 4 | not known |
| 32 | 8 | only when the version is above 27 and not 190820018: more about the order of the pixels |

Up to version 11, and in version 190820018, the bytes at 14 and 15 have changed places, and the number of sizes isn't multiplied.

Then comes an entry of 16 bytes for each size of each picture: place of the pixels (8 bytes), length of a row (4) and length of the pixels (4). A row can be longer in the file than the picture needs; the rest of each row is to be left out. The largest size comes first.

Some kinds of pixels: 28 and 29 red, green, blue, opacity; 71 and 72 DXT1; 80 BC4; 98 and 99 BC7.

**Packed pixels.** The versions 241106027 (Monster Hunter Wilds), 250813143 and 251111100 have one more list after the entries: 8 bytes for each size, with the packed length and the place, counted from the end of this list. The pixels are packed with GDeflate if they start with the bytes 04 FB.

## Open questions and notes

- Game Extractor reads the place of the pixels at offset 40. This is the first entry of the list in version 30.

## Sources

- Date: <https://store.steampowered.com/app/530620/>
- [`Viewer_PAK_KPKA_TEX_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PAK_KPKA_TEX_TEX.java)
- [`file_re_tex.py`](https://github.com/NSACloud/RE-Mesh-Editor/blob/622daa75b41ec622c3444ecb44ef31a651692687/modules/tex/file_re_tex.py)
