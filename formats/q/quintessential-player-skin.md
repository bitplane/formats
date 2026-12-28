---
id: quintessential-player-skin
name: "Quintessential Player skin"
also_known_as: ["QCD skin", "QMP skin", "Quintessential Media Player skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["qsk", "qsf"]
mime_types: []
platforms: ["Windows"]
developers: ["Quinnware"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the maker's manual, 19 February 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "software that opens it"]
---

# Quintessential Player skin

The look of a music player for Windows, first called Quintessential CD (QCD), later Quintessential Media Player (QMP). A skin is a set of BMP pictures. One of them is a map: each part of the window is painted there in a colour of its own, and the colour tells the player what the part does.

## How to recognise it

The file is a ZIP archive with another ending. `.qsk` holds a skin with one mode, called a kid. `.qsf` holds a family: a skin with several modes, up to nine, between which the user can switch.

Inside are at least a body picture, a map picture and one picture with buttons, for example `Body.bmp`, `Map.bmp` and `ButtonSet.bmp`.

## Versions and variants

- Kid, `.qsk`. Settings are in `SkinKid.ini`.
- Family, `.qsf`. Settings are in `SkinFamily.ini`. Its modes lie in folders, or the archive holds several complete `.qsk` files.

Skins for QCD mostly work in QMP. A skin for QMP also opens in QCD, but newer parts such as the library and the album picture do nothing there. The Japanese fan wiki says this; it was not tested here.

## What opens it

| Program | What it does |
|---|---|
| Quintessential Media Player | shows and switches skins |
| any ZIP program | unpacks the pictures, which are ordinary BMP files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Skins page of the Japanese QMP wiki](https://wikiwiki.jp/qmp/Skins), which explains the types and keeps a copy of the maker's manual, no longer available from the maker: "Quintessential Media Player Skinning", revision 5.00-1, 2007

## Samples

- [Skins for Quintessential Media Player](https://archive.org/details/stargate-sg-1with-media-library) → `QCDSkins.zip`: 239 `.qsf` files, for example `4Corners.qsf`

## Original software

Quintessential Media Player by Quinnware, no longer offered by its maker according to the wiki.
- [Quintessential Player](https://archive.org/details/tucows_334069_Quintessential_Player) (2004)

It was not opened for this page.

## Related formats

- [Winamp 2 skin](../w/winamp-2-skin.md), another skin made of BMP pictures in a ZIP archive
- [BMP](../b/bmp.md), the form of all pictures inside

## Technical specification

### Map
`map.bmp` has 24 or 32 bits per pixel and only flat colours, without smoothed edges. An area of a known colour gives the place, size and shape of a part. Unknown colours are ignored.

| Colour (red, green, blue in hex) | Part |
| --- | --- |
| 000000 | body, the main window |
| 112233 | extension 0 |
| 111111, 222222 … 999999 | extensions 1 to 9 |
| 9900CC | title bar |
| 9900FF | album picture |
| FFFF00 | progress slider |
| 999900 | main volume slider |

The list in the manual is longer. An extension is a part of the window that opens and closes, or a window of its own.

### Body
`body.bmp` is the picture of the main window. Extensions can be on the same map and body picture, each at its own place. When they overlap they need their own files, `map0.bmp` to `map9.bmp` and `body0.bmp` to `body9.bmp`. The place on such a map is still the place on the screen, while the body picture always begins at the top left corner of its file.

### Button pictures
One file holds one group of parts, one part per row. Each row has four pictures of the same size: normal, lit or under the mouse, pressed, pressed and lit. One pixel separates neighbouring pictures and rows. Parts the skin doesn't use take no row.

| File | Rows |
| --- | --- |
| `ButtonSet.bmp` | eject, previous, next, stop, pause, play |
| `WindowSet.bmp` | window buttons |
| `ExtBtnSet.bmp` | buttons for the extensions |
| `TrackSet.bmp` | track buttons |
| `EncoderSet.bmp` | recording buttons |
| `TimerSet.bmp` | digits of the time display |
| `SliderSet.bmp`, `EqSet.bmp` | sliders and equaliser |
| `SkinCtrlSet.bmp`, `ResizeSet.bmp` | buttons of the skin itself, handles for resizing |
| `MenuSet.bmp` | banners at the side of two menus, 23 pixels wide |

Some of these files begin with a small map of their own. A line in the colour 777777 ends it, and the pictures follow below.

The time display has the digits 0 to 9, a colon and a minus sign side by side without gaps. Colon and minus are equally wide: each takes half of what is left to the right of the 9. They are never wider than a digit.

### Resizing
`mapbreaksH.bmp` and `mapbreaksV.bmp` show by coloured lines where the window can grow. The colours 000000, 111111 … 999999 stand for ten kinds of line. The width of a line says how many pixels are repeated to fill the new space.

### Window frames
`BorderSet.bmp` holds the frame for extra windows. `BorderWeb.bmp`, `BorderVis.bmp` and `BorderVideo.bmp` can replace it for one kind of window. A small map at the top marks 16 pieces: four corners and three pieces per side, the middle one repeated to fill the length. The pictures lie below in three rows: top, then left and right side, then bottom.

### Lettering
`CharSet.bmp` and `SmallCharSet.bmp` are fonts. In the top row of pixels a black pixel starts a character and white ones continue it. Two black pixels next to each other mean a character without width. The characters begin with the space, code 32, and run up to 255 at most. Below, white is solid, black is transparent and grey is in between. The colour of the text comes from the pixel at the top left corner, or from `CharSet.ini`, which can also name Windows fonts.

### Other files
`Thumbnail.bmp` is a preview of 60 by 60 pixels. `Comments.txt`, `SkinLayout.ini` and `SkinColor.ini` can follow.

## Open questions and notes

The manual is 58 pages long. This page leaves out the colours of the single buttons and most settings.

- Still to find: the year of the first skins

## Sources

- Date: <https://wikiwiki.jp/qmp/Skins>
- [Skins page of the Japanese QMP wiki](https://wikiwiki.jp/qmp/Skins)
