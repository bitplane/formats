---
id: jetaudio-skin
name: "jetAudio Skin"
also_known_as: ["JSK", "JSC"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["jsk", "jsc", "jcsk", "uib"]
mime_types: []
platforms: ["Windows"]
developers: ["Cowon"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# jetAudio Skin

A skin for the media player jetAudio. The maker writes a text file and draws BMP pictures; a program joins them into one file with the extension `.jsk`.

## How to recognise it

The text file, `.jsc`, has sections in angle brackets and starts with comments between `<!--` and `-->`. How the finished `.jsk` file is built isn't described.

## Versions and variants

- `.jsk` for jetAudio, `.jcsk` for jetCast, another program by the same firm.
- `.uib` is a jetAudio theme in a list of formats. The manual for version 5 doesn't name it.

## What opens it

| Program | What it does |
|---|---|
| jetAudio | uses them |
| jetAudio Skin Maker, `makejsk.exe` | makes the finished file from the text and the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JetAudio 5 Skin Make Manual](http://www.jetaudio.com/download/5fc01426-741d-41b8-a120-d890330ec672/jetAudio/Download/jetaudio/SDK/Skin/jad5_skin_manual_eng.pdf) by the maker, for versions 5 and 6. The maker's site also has a package for version 8, which wasn't opened.

## Samples

- [jetAudio skins](https://archive.org/details/jet-audio-skins-backup): 53 single `.jsk` files, saved by a user. They were not opened for this page.

## Original software

- jetAudio Skin Maker comes with the player.
- [jetAudio 4](https://archive.org/details/jetaudiopro_202512) by Cowon, a disc image, and [jetAudio Basic](https://archive.org/details/jad-8103-basic) (`JAD8103_BASIC.exe`), both for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

The text file has a section for each part of the player. A button, for example:

| Name | What it is |
|---|---|
| `Type` | 1 button, 2 picture only for show, 10 text, 11 text only for show, 31 level slider, 32 upright slider |
| `ID` | the number of this button or part |
| `Flag` | bits: 1 the shape follows the transparent colour, 2 a small arrow, 8 the pointer becomes a hand, 0x20 repeats while pressed |
| `PosX`, `PosY` | place in the window, counted from the top left |
| `Bitmap0_Normal`, `Bitmap0_Pressed`, `Bitmap0_Hovered`, `Bitmap0_Disabled` | BMP files for the four states. One is enough |

- Values in quotes can start with `#` for a colour as red, green and blue, with `H` for a hexadecimal and with `B` for a binary number.
- The colour red 255, green 0, blue 255 is transparent.
- `preview.bmp`, 160 × 114 pixels, is shown in the menu.

## Open questions and notes

- The manual asks makers to pack a finished `.jsk` file as a ZIP file before they send it.

## Sources

- [JetAudio 5 Skin Make Manual](http://www.jetaudio.com/download/5fc01426-741d-41b8-a120-d890330ec672/jetAudio/Download/jetaudio/SDK/Skin/jad5_skin_manual_eng.pdf)
