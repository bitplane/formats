---
id: bsplayer-skin
name: "BSPlayer skin"
also_known_as: ["BSZ", "BS.Player skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["bsz"]
mime_types: []
platforms: ["Windows"]
developers: ["Webteh"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# BSPlayer skin

The look of the film player BSPlayer: a ZIP file with BMP pictures and a text file that tells where each button goes.

## How to recognise it

A ZIP file (`PK`) with the extension `.bsz` and a `skin.ini` in it, which has the section `[BSPlayer.Skin]`.

## Versions and variants

- `Version=1.00` in the example of the maker

## What opens it

| Program | What it does |
|---|---|
| - BSPlayer | the program the skins are made for |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BSPlayer Skin Doc](https://bsplayer.com/files/resources/BSPlayerSkin_Doc.pdf) (PDF) on the maker's site: guide with a complete `skin.ini`

## Samples

None recorded yet.

## Original software

- [BSPlayer 0.85](https://archive.org/details/bplay085)

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md)
- [Winamp 2 skin](../w/winamp-2-skin.md) and [Windows Media Player skin](../w/windows-media-player-skin.md), built in the same way

## Technical specification

The parts of a skin:

| File | Content |
| --- | --- |
| `skin.ini` | the description |
| main picture, `Main.bmp` in the example | background of the window |
| name + `n.bmp`, `d.bmp`, `u.bmp` | a button: normal, pressed, with the mouse over it |
| bitmap of a slider, such as `seek.bmp` | position in the film or volume |
| `rgn.dat`, `rgnfs.dat` | shape of the window, made by the program so that the skin loads faster |

**`skin.ini`.** Places are in pixels from the top left. Colours are six hexadecimal digits. Lines with `;` are remarks.

| Section | Keys |
| --- | --- |
| `[BSPlayer.Skin]` | `Version` |
| `[Settings]` | `SkinType` (0 two windows, 1 one window), `MainImg` (main picture), `MainAnySape` (1: the colour of the pixel at 0, 0 is transparent, spelt like this), `Ext` (extension of the pictures), `LoadFont1` and so on (fonts to load) |
| `[Buttons]` | `Number`, then `Btn1`, `Btn2` … |
| `[Display]` | texts: `Title`, `MovInfo`, `Status`, `MovTimeLen`, `sRepeat`, `Subs`; also `MaxTitleWidth` and `MaxSubsWidth` |
| `[TrackBar]`, `[Volume]` | `PosSize` (x, y, width, height), `Kind`, `Bitmap`, `ButtonImg`, `TransparentBg`, `Border`, `BorderColor`, `Color`, `MouseOverColor`, `BackColor` |
| `[GUI]` | colours of menus and playlist |
| `[Text]` | `Author`, `URL`, `Description` |

- A button: `name,x,y,type,action;description`. The type is 0 normal, 1 shaped, 2 transparent, 3 blended (not supported yet). The action is a number from the file `bsp.h` of the program, for example 20 play, 21 pause, 22 stop.
- A text: `x,y;font,size,style;colour`. The style is N normal, B bold, I italic, U underlined, or several of them.
- `Kind` is H or V for a simple slider, HB or VB for one with a bitmap, HBtn or VBtn for a button that moves, each across or upright. With HB and VB the width and height in `PosSize` are ignored.

## Open questions and notes

- The guide doesn't tell the order of red, green and blue in the colours.
- A skin for the full screen has a file of its own, which isn't described here.

## Sources

- Date: no source
- [BSPlayer Skin Doc](https://bsplayer.com/files/resources/BSPlayerSkin_Doc.pdf)
