---
id: south-park-rally-vram
name: "South Park Rally VRAM textures"
also_known_as: ["PIFF", "VVTP"]
kinds: ["texture"]
extensions: ["vram"]
mime_types: []
platforms: ["Windows"]
developers: ["Tantalus Interactive"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# South Park Rally VRAM textures

Textures of the Windows version of the game South Park Rally, several in one file, with 4 to 32 bits per pixel.

## How to recognise it

The file starts with `PIFF`, and `VVTP` is at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |
| [South Park Rally Toolkit](https://github.com/herbert3000/South-Park-Rally-Toolkit) | changes the textures to BMP files and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_VRAM_PIFF_VRAMTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VRAM_PIFF_VRAMTEX.java) and [`Plugin_VRAM_PIFF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_VRAM_PIFF.java)
- South Park Rally Toolkit: [`GameResourceReader.java`](https://github.com/herbert3000/South-Park-Rally-Toolkit/blob/8c927c27f4cc7e14853156edcc695eeb06176800/South%20Park%20Rally%20Toolkit/src/fileIO/GameResourceReader.java)
- South Park Rally Toolkit: [`Bitmap.java`](https://github.com/herbert3000/South-Park-Rally-Toolkit/blob/8c927c27f4cc7e14853156edcc695eeb06176800/South%20Park%20Rally%20Toolkit/src/entities/Bitmap.java), the pixels and the flags

## Samples

- [South Park Rally](https://archive.org/details/SouthParkRally_201903), disc image, folder `art`: `Bebe.vram`, `Carriage.vram`, `Chef.vram` and others

## Original software

- [South Park Rally](https://archive.org/details/SouthParkRally_201903), Windows, 1999

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file starts with `PIFF`, its length less 8, and `VVTP`. Then come the textures. Each starts with `BODY` and the length of what follows (4 bytes):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 64, the length of this header; the palette starts there |
| 4 | 4 | number of the texture |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | flags |
| 14 | 2 | bits per pixel |
| 16 | 16 | masks for the bits of opacity, red, green, blue |
| 32 | 4 | place of the pixels |
| 36 | 4 | place of the palette |
| 40 | 4 | number of smaller sizes |
| 44 | 20 | 0 |
| 64 | | palette, if there is one, then the pixels |

| Flag | Meaning |
|---|---|
| 1 | no palette |
| 2 | with opacity |
| 4 | 4 bits per pixel |
| 8 | 8 bits per pixel |
| 16 | no opacity |
| 128 | smaller sizes follow |

The palette has 16 or 256 colours: red, green, blue and a fourth byte. In 4-bit pixels the low half of a byte is the left one. With 16, 24 or 32 bits the masks say where the colours are. The top row comes first. Each smaller size has half the width and height of the one before.

## Open questions and notes

- Game Extractor writes in its remarks that the place of the pixels is always 1,088. That goes only for textures with 256 colours.

## Sources

- Date: <https://en.wikipedia.org/wiki/South_Park_Rally>
- [`Viewer_VRAM_PIFF_VRAMTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VRAM_PIFF_VRAMTEX.java)
- [`Plugin_VRAM_PIFF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_VRAM_PIFF.java)
- [`GameResourceReader.java`](https://github.com/herbert3000/South-Park-Rally-Toolkit/blob/8c927c27f4cc7e14853156edcc695eeb06176800/South%20Park%20Rally%20Toolkit/src/fileIO/GameResourceReader.java)
- [`Bitmap.java`](https://github.com/herbert3000/South-Park-Rally-Toolkit/blob/8c927c27f4cc7e14853156edcc695eeb06176800/South%20Park%20Rally%20Toolkit/src/entities/Bitmap.java)
