---
id: nintendo-anime-channel-3dst
name: "Nintendo Anime Channel texture (3DST)"
also_known_as: ["3DST"]
kinds: ["texture"]
extensions: ["3dst"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: []
first_released: "<=2015"
date_basis: "sourced limit: a film of the channel recorded in 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["developer", "samples", "original software"]
---

# Nintendo Anime Channel texture (3DST)

Pictures of the Nintendo Anime Channel, a program for the Nintendo 3DS that showed cartoons. The small pictures of its menus are in such files.

## How to recognise it

Begins with the word `texture` in small letters and 9 zero bytes. The files of [Minecraft for the 3DS](../m/minecraft-3ds-3dst.md) have the same ending, but begin with `3DST`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2) (Windows) | shows and writes the picture |
| [Ohana3DS Rebirth](https://github.com/gdkchan/Ohana3DS-Rebirth) (Windows) | shows the picture |
| [3DSTTool](https://github.com/DaniElectra/3DSTTool) | changes the picture to PNG and other formats and back; all kinds of pixels but ETC1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Kuriimu2: [`3dst.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/8cc3c310a597fdf78209d693c7333009d772c15f/plugins/Nintendo/plugin_nintendo/Images/3dst.cs), [`3dstSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/8cc3c310a597fdf78209d693c7333009d772c15f/plugins/Nintendo/plugin_nintendo/Images/3dstSupport.cs)
- Ohana3DS Rebirth: [`3DST.cs`](https://github.com/gdkchan/Ohana3DS-Rebirth/blob/c50635e82763fad9d1bcc30a905523a1b92d7d1f/Ohana3DS%20Rebirth/Ohana/Textures/3DST.cs)
- 3DSTTool: [`Decode.cs`](https://github.com/DaniElectra/3DSTTool/blob/baf24731f91bd44ba3c77ba9b3ebd7df643d86d5/3DSTTool/Decode.cs)

## Samples

None recorded yet.

## Original software

The program itself was not found; archive.org was searched on 28 December 2026. The films that it showed, which are another format:

- [Nintendo Anime Channel](https://archive.org/details/krbay-nintendo-anime-channel), 2015, films in the Moflex format

## Related formats

- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): stores the pixels in the same order
- [Minecraft 3DS texture (3DST)](../m/minecraft-3ds-3dst.md): another format with the same ending

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 7 | `texture` |
| 0x07 | 9 | zero |
| 0x10 | 2 | width |
| 0x12 | 2 | height |
| 0x14 | 2 | kind of pixels |

The pixels begin at 0x80 and go to the end of the file.

| Kind | Pixels |
|---|---|
| 0 | 32 bits: alpha, blue, green, red, a byte each |
| 1 | 24 bits: blue, green, red |
| 2 | 8 bits of alpha |
| 4 | ETC1 without alpha |
| 5 | 16 bits: 5 red, 5 green, 5 blue, 1 alpha, red in the highest bits |
| 6 | 16 bits: 5 red, 6 green, 5 blue |
| 7 | 16 bits: 4 each of red, green, blue, alpha |

The picture is cut into tiles of 8 × 8 pixels, row by row. In a tile the bits of the place of a pixel, from the lowest on, belong in turn to x and y: first the pixels (0,0), (1,0), (0,1), (1,1), then the next square of four.

The picture is stored upside down. The 3DS turns it over when it loads it.

## Open questions and notes

- None of the readers knows a kind 3.
- 3DSTTool reads one byte for the kind of pixels, the others two.
- Ohana3DS and Kuriimu2 leave the picture upside down. 3DSTTool can turn it.

## Sources

- Date: [a film of the channel](https://archive.org/details/youtube-qu2lPPSMAb4)
- <https://github.com/FanTranslatorsInternational/Kuriimu2/blob/8cc3c310a597fdf78209d693c7333009d772c15f/plugins/Nintendo/plugin_nintendo/Images/3dstPlugin.cs>
- <https://github.com/DaniElectra/3DSTTool/blob/baf24731f91bd44ba3c77ba9b3ebd7df643d86d5/3DSTTool/RGBA8.cs>
- [`3dst.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/8cc3c310a597fdf78209d693c7333009d772c15f/plugins/Nintendo/plugin_nintendo/Images/3dst.cs)
- [`3dstSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/8cc3c310a597fdf78209d693c7333009d772c15f/plugins/Nintendo/plugin_nintendo/Images/3dstSupport.cs)
- [`3DST.cs`](https://github.com/gdkchan/Ohana3DS-Rebirth/blob/c50635e82763fad9d1bcc30a905523a1b92d7d1f/Ohana3DS%20Rebirth/Ohana/Textures/3DST.cs)
- [`Decode.cs`](https://github.com/DaniElectra/3DSTTool/blob/baf24731f91bd44ba3c77ba9b3ebd7df643d86d5/3DSTTool/Decode.cs)
