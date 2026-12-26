---
id: getright-skin
name: "GetRight skin"
also_known_as: ["GRS"]
kinds: ["document, catalogue or container"]
extensions: ["grs"]
mime_types: []
platforms: ["Windows"]
developers: ["Headlight Software"]
first_released: "~2000"
date_basis: "sourced: version 4.2b, whose text names skins as a feature, is from 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "viewer or converter"
status: researched
needs: ["samples"]
---

# GetRight skin

A new look for the download window of GetRight, a download manager for Windows. A skin is a ZIP archive with another ending. In it are one bitmap with all the parts of the window and a text file that says where each part is.

## How to recognise it

A ZIP archive, so it starts with `PK`. What tells it from other archives are the files in it: `skin.bmp` and `skin.ini`, or `skin2.bmp` and `skin2.ini`.

## Versions and variants

There are two kinds:

- The first kind has `skin.bmp` and `skin.ini`, for GetRight 4.2 and higher. The bitmap follows a fixed template
- The second kind has `skin2.bmp` and `skin2.ini`. The bitmap can have any size and shape, and the text file gives the place of every part. The maker's pages name GetRight 4.3 and higher for it, and the text of the example file 4.2d and higher

## What opens it

| Program | What it does |
|---|---|
| GetRight (Windows) | the program itself |
| any program for ZIP archives | takes out the bitmap and the text files |

None of the programs was run for this page.

## Documentation

- [Designing GetRight Skins](https://web.archive.org/web/20090107022721/http://www.getright.com/makeskins.html), the maker's description of the first kind, in the Wayback Machine
- [Advanced skins](https://web.archive.org/web/20081121090405/http://www.getright.com/advancedskins.html), the maker's description of the second kind
- [Example of `skin2.ini`](https://web.archive.org/web/20090107025201if_/http://www.getright.com/pete/skin2_ini.txt) with the maker's remarks on every value

## Samples

None recorded yet.

## Original software

- [GetRight 4.2b](https://archive.org/details/getrt42b_zip) (2000) for Windows. The package was not unpacked for this page.
- [GetRight 3.3.3](https://archive.org/details/20210725_20210725_1401) (1999), a version from before the skins

## Related formats

- [BMP](../b/bmp.md): the picture inside

## Technical specification

**First kind.** `skin.bmp` is an ordinary bitmap, made from the maker's template. The maker asks for 8 bits per pixel or less, because 24-bit bitmaps work in Windows ME, 2000 and XP but not in 95 and 98. `skin.ini` is a text file in the usual form of Windows:

| Section | Values |
|---|---|
| `[Colors]` | `TEXT_RGB`, `TITLE_RGB`, `INACTIVE_TITLE_RGB`, `BUTTON_RGB`, `BUTTON_DOWN_RGB`, `TEXT_SHADOW_RGB`, each written like `0xFFFFFF` |
| `[Options]` | `TRANSPARENT` and `SHADOW`, 1 or 0 |
| `[Offsets]` | `TITLE_X`, `TITLE_Y` |
| `[Author]` | `SKIN_NAME`, `NAME`, `URL` |

**Second kind.** `skin2.bmp` is one bitmap with up to 256 colours that holds all the parts. `skin2.ini` gives a place (`X`, `Y`) and mostly a height and a width (`H`, `W`) for each part, in dots. Buttons have three pictures: normal, pressed (`Down`) and with the mouse over them (`Over`). Some of the sections, from the example and the page on advanced skins:

| Section | What it holds |
|---|---|
| `[Defaults]` | colour, shadow colour and font of the text |
| `[Options]` | `Transparent`, `Shadow`, `MouseOver` |
| `[Main]` | size of the window, its title bar, and the dot whose colour is transparent |
| `[TitleButtons]`, `[Buttons]`, `[ControlButton]` | the buttons and their states |
| `[Progress]`, `[Graph]` | the progress bar and the graph of the speed |
| `[Animation]` | a moving part with up to 20 pictures |
| `[Text]` | places of the texts |
| `[Author]` | who made the skin |

Lines that start with `//` are remarks. A sound `click.wav` may be in the archive too. It is played when a button is clicked.

## Open questions and notes

- Find a skin and compare it with the description

## Sources

- The date: [GetRight 4.2b](https://archive.org/details/getrt42b_zip)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/g/grs.trid.xml), made from 45 files
- [Designing GetRight Skins](https://web.archive.org/web/20090107022721/http://www.getright.com/makeskins.html)
- [Advanced skins](https://web.archive.org/web/20081121090405/http://www.getright.com/advancedskins.html)
- [Example of `skin2.ini`](https://web.archive.org/web/20090107025201if_/http://www.getright.com/pete/skin2_ini.txt)
