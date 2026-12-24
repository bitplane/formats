---
id: ay-emul-skin
name: "AY Emulator Skin"
also_known_as: ["Ay_Emul skin"]
kinds: ["raster"]
extensions: ["ays"]
mime_types: []
platforms: ["Windows"]
developers: ["Sergey Bulba"]
first_released: "<=2005"
date_basis: "sourced limit: the year in the source of version 2.8"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader"]
---

# AY Emulator Skin

The window of Ay_Emul, a player for the music of computers with the sound chips AY-3-8910 and YM2149. It is one packed BMP picture with all buttons and lamps at fixed places.

## How to recognise it

The file starts with the text `Ay_Emul 2.0 Skin File`, then the bytes 0D 0A 1A.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Ay_Emul](https://github.com/delphi-pascal-archive/ay_emul_2.8/blob/bb8cb89fe8f52dd7a71e916ac7f408dbd4777bcf/MainWin.pas) (Delphi) | uses them, and its source shows the layout |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [A help page of Ay_Emul](https://github.com/rio-rattenrudel/Ay_Emul/blob/3d79f4fd06a17e8c765d27974d831216a37df8de/HELP/html/ay_en_sup_skinfiles.htm) tells how to use skins. The layout is taken from the source.

## Samples

None recorded yet.

## Original software

- The help page names Skin Manager II as the program that makes skins.

## Related formats

None known.

## Technical specification

| Offset | Size | What it is |
|---|---|---|
| 0 | 24 | `Ay_Emul 2.0 Skin File`, 0D 0A 1A |
| 24 | 4 | size after unpacking, low byte first |
| 28 | | packed data |

The packing is the one LHA calls `-lh5-`: a window of 8 KB and codes of different length, with copies of 3 to 256 bytes.

After unpacking there are:

1. the name of the author, ending with a zero byte
2. a comment, ending with a zero byte
3. a BMP file

The top left part of the picture, 358 × 123 pixels, is the window with everything switched off. The pressed buttons and lit lamps are around it, and a few in corners of the window part that the window itself does not show. The program copies them from fixed places:

| Part | Size | In the window | Pressed or lit |
|---|---|---|---|
| Previous | | 80, 96 | |
| Play | 35 × 27 | 119, 96 | 119, 122 |
| Pause | | 158, 96 | |
| Stop | | 197, 96 | |
| Next | | 235, 96 | |
| Open | | 275, 96 | |
| Loop | 21 × 21 | 52, 100 | 337, 103 |
| Mixer | 26 × 26 | 318, 21 | 52, 124 |
| List | 26 × 26 | 310, 77 | 26, 124 |
| Tools | 26 × 26 | 322, 50 | 0, 124 |
| Minimise | 16 × 16 | 282, 6 | 0, 0 |
| Close | 16 × 16 | 304, 6 | 342, 0 |
| About | 49 × 8 | 258, 84 | 0, 115 |
| Lamp AY | 45 × 7 | 99, 26 | 312, 142 |
| Lamp YM | 46 × 7 | 144, 26 | 311, 134 |
| Lamp Stereo | 44 × 7 | 190, 26 | 313, 126 |

The positions are the left and the top edge. The buttons in the row from Previous to Open are all 35 × 27 pixels and have their pressed picture at row 122.

The handle of the volume slider is 18 × 11 pixels at 317, 113, and that of the progress slider 20 × 10 at 0, 103. In both, the colour of the top left pixel is transparent.

## Open questions and notes

- The skin built into the program is the same data without the first 28 bytes.

## Sources

- [Ay_Emul 2.8, MainWin.pas](https://github.com/delphi-pascal-archive/ay_emul_2.8/blob/bb8cb89fe8f52dd7a71e916ac7f408dbd4777bcf/MainWin.pas)
- [Ay_Emul 2.8, lh5.pas](https://github.com/delphi-pascal-archive/ay_emul_2.8/blob/bb8cb89fe8f52dd7a71e916ac7f408dbd4777bcf/lh5.pas)
- [Ay_Emul 2.8, UniReader.pas](https://github.com/delphi-pascal-archive/ay_emul_2.8/blob/bb8cb89fe8f52dd7a71e916ac7f408dbd4777bcf/UniReader.pas)
- [Ay_Emul help, skin files](https://github.com/rio-rattenrudel/Ay_Emul/blob/3d79f4fd06a17e8c765d27974d831216a37df8de/HELP/html/ay_en_sup_skinfiles.htm)
