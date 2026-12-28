---
id: windows-media-player-skin
name: "Windows Media Player skin"
also_known_as: ["WMZ skin", "WMS", "Windows Media Player theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["wmz", "wms"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Windows Media Player skin

The look of the Windows Media Player from version 7 on: pictures, a description in XML and often scripts. The pictures can have any shape, and a second, invisible picture tells with its colours which button lies where.

## How to recognise it

A `.wmz` file is a ZIP file (`PK`) with a `.wms` file in it. The description in that file starts with the element `THEME`.

## Versions and variants

- `.wms`: the description by itself, with its pictures beside it
- `.wmz`: everything in one packed file

## What opens it

| Program | What it does |
|---|---|
| Windows Media Player | shows skins. On Windows 11 from version 24H2 this ends in November 2026 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Microsoft, [Windows Media Player Skins](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/windows-media-player-skins), with [Skin Files](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-files), [Skin Definition File](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-definition-file), [Art Files](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/art-files), [Mapping Images](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/mapping-images), [Skin Programming Reference](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-programming-reference), [VIEW Element](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/view-element) and [BUTTONGROUP Element](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/buttongroup-element)

## Samples

- [Windows Media Player Skins Collection](https://archive.org/details/windowsmediaplayerskinscollection): over 160 `.wmz` files with a picture of each
- [Five skins by Acer](https://archive.org/details/acer-wmp-skins)

## Original software

- Windows Media Player, a part of Windows
- [Version 7.1](https://archive.org/details/mp71_20210304) of May 2001 for Windows 2000, installer
- [Windows Media Player 9 Series SDK](https://archive.org/details/WMPlayer9SeriesSDK) of 2003, for making skins and other additions

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md), [GIF](../g/gif.md), [JPEG](../j/jpeg.md) and [PNG](../p/png.md), the pictures
- [Winamp 2 skin](../w/winamp-2-skin.md) and [BSPlayer skin](../b/bsplayer-skin.md)
- The Bonus Pack for version 7, of December 2000, had a tool that turned Winamp skins into skins for this player.

## Technical specification

| File | Content |
| --- | --- |
| `.wms` | description in XML, exactly one |
| BMP, GIF, JPEG, PNG | the pictures |
| `.js` | scripts in JScript |

**The description.** Big and small letters in names don't matter.

| Element | Meaning |
| --- | --- |
| `THEME` | the whole skin |
| `VIEW` | a window. A skin can have several |
| `SUBVIEW` | a part of the window that can move or hide |
| `BUTTON` | a button by itself |
| `BUTTONGROUP` with `BUTTONELEMENT` | several buttons cut from one picture |
| `SLIDER`, `CUSTOMSLIDER`, `PROGRESSBAR` | sliders and bars |
| `TEXT`, `PLAYLIST`, `LISTBOX`, `EDITBOX`, `POPUP` | texts and lists |
| `VIDEO`, `EFFECTS` | window for the film and for moving patterns |

`VIEW` names its picture in `backgroundImage` and its scripts in `scriptFile`. Colours are set with `backgroundColor`.

**A group of buttons** has pictures of the same size for each state. They lie exactly over each other:

| Attribute | Picture |
| --- | --- |
| `image` | normal |
| `hoverImage` | with the mouse over it |
| `downImage` | pressed |
| `hoverDownImage` | pressed, with the mouse over it |
| `disabledImage` | switched off |
| `mappingImage` | the map: each button has an area of one colour of its own |

Each `BUTTONELEMENT` names the colour of its area in the map. `transparencyColor` gives the colour that isn't drawn.

## Open questions and notes

- That a `.wmz` skin is a ZIP file isn't in the pages of Microsoft that were opened. It comes from general knowledge of the format, and so does this: packed Windows metafiles have the same extension, but they are gzip files.
- The full list of attributes is in the reference of Microsoft.

## Sources

- Date: [Microsoft, 17 July 2000](https://news.microsoft.com/source/2000/07/17/microsoft-windows-media-player-7-brings-click-and-play-digital-media-to-millions-around-the-globe/): version 7 is out, with more than 20 skins
- [Microsoft, 4 December 2000](https://news.microsoft.com/source/2000/12/04/microsoft-releases-new-windows-media-player-7-bonus-pack-with-mp3-converter-for-the-holidays/): the Bonus Pack
- [Windows Media Player Skins Collection](https://archive.org/details/windowsmediaplayerskinscollection): its list of files
- [Windows Media Player Skins](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/windows-media-player-skins)
- [Skin Files](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-files)
- [Skin Definition File](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-definition-file)
- [Art Files](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/art-files)
- [Mapping Images](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/mapping-images)
- [Skin Programming Reference](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/skin-programming-reference)
- [VIEW Element](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/view-element)
- [BUTTONGROUP Element](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/wmp/buttongroup-element)
