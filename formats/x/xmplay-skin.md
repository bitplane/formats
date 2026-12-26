---
id: xmplay-skin
name: "XMPlay skin"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["xmpskin"]
mime_types: []
platforms: ["Windows"]
developers: ["Un4seen Developments"]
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
needs: ["date", "specification"]
---

# XMPlay skin

The look of XMPlay, a music player for Windows. The file is a ZIP archive with pictures of the windows, second pictures that mark where the buttons are, and a text file with sizes and colours.

## How to recognise it

A ZIP archive with a file `skinconfig.txt`.

## Versions and variants

Old skins with the same purpose were Windows DLL files. The tool below can't read those.

## What opens it

| Program | What it does |
|---|---|
| XMPlay | uses them |
| [XMPlay Skin Scaler](https://github.com/ThomasRadeke/xmplay-skin-scaler/blob/66ed630792f401c45cd68a761024a3ba45107120/functions.inc.php) (PHP) | reads a skin, enlarges its pictures and writes a new one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- XMPlay Support, [Basic Skinning](https://support.xmplay.com/article.php?id=8), by Thomas Radeke

## Samples

- [XMPlay Support](https://support.xmplay.com/) offers more than 150 skins

## Original software

- XMPlay

## Related formats

- [BMP](../b/bmp.md)
- [PNG](../p/png.md)

## Technical specification

- Pictures are BMP or PNG files. `panel_main.bmp` shows the main window, `button_pause.bmp` the button for pause and `slider_horiz.bmp` the horizontal sliders, for instance for the volume. Names with `mini` belong to the small window.
- `mask_main.bmp` is as large as the main window and has a palette of 256 colours. The number of the colour, not the colour itself, tells what lies there: 2 is the place of the title, other numbers are buttons and sliders. The list is in a text file that comes with the maker's skinning kit.
- `skinconfig.txt` has lines `name = value`. A `;` starts a remark. Entries that start with `pos_` give places, `font_…size` the sizes of the letters. `color_seethru` is the colour that is transparent, six hexadecimal digits.
- Fonts can be in the archive too (`fon`, `ttf`, `otf`).

## Open questions and notes

- The skinning kit with the full list was not opened for this page.
- Still to find: full list of the numbers in a mask

## Sources

- Date: no source
- [XMPlay Support, Basic Skinning](https://support.xmplay.com/article.php?id=8)
- [XMPlay Skin Scaler, functions.inc.php](https://github.com/ThomasRadeke/xmplay-skin-scaler/blob/66ed630792f401c45cd68a761024a3ba45107120/functions.inc.php)
