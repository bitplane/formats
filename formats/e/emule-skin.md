---
id: emule-skin
name: "eMule skin and toolbar picture"
also_known_as: ["eMule skin profile", "eMuleToolbar.kad02"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["eMuleSkin.ini", "eMuleToolbar.kad02.bmp", "eMuleToolbar.kad02.gif", "eMuleToolbar.kad02.png"]
mime_types: []
platforms: ["Windows"]
developers: ["eMule project"]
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
needs: ["samples", "date", "documentation"]
---

# eMule skin and toolbar picture

Two kinds of file change the look of the file-sharing program eMule: a skin profile, which names other icons and pictures, and a picture with the buttons of the toolbar.

## How to recognise it

A skin profile is a text file whose name ends in `.eMuleSkin.ini`, with the sections `[Icons]`, `[Bitmaps]` and `[Colors]`.

A toolbar picture has a name that ends in `.eMuleToolbar.kad02.bmp`, `.gif` or `.png`. It is one row of 14 square buttons.

## Versions and variants

The toolbar picture has buttons of 16 × 16 or 32 × 32 pixels.

## What opens it

| Program | What it does |
|---|---|
| eMule | uses both |
| Any picture viewer | opens the toolbar picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description was found. The page follows the source of eMule 0.50a: [emule.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/emule.cpp), [MuleToolBarCtrl.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/MuleToolBarCtrl.cpp), [EnBitmap.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/EnBitmap.cpp) and [emuleDlg.h](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/emuleDlg.h).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [aMule Skin](../a/amule-skin.md), for aMule, is another format.

## Technical specification

**Skin profile**

| Section | Lines |
|---|---|
| `[Icons]` | name of an icon in the program = a file |
| `[Bitmaps]` | name of a picture in the program = a file |
| `[Colors]` | name of a colour = red, green, blue |

After the file name of an icon there can be a comma and a number. The icon is then taken out of a program or library: the number is its place in that file or its resource number.

A file name without a full path counts from the folder of the profile. Names such as `%WINDIR%` are replaced. What the profile doesn't name comes from the program.

**Toolbar picture**

The buttons stand side by side in this order: Connect, Disconnect, Stop connecting, Kademlia, Server, Transfer, Search, Shared files, Messages, IRC, Statistics, Preferences, Tools, Help.

The picture must be exactly 14 buttons wide and one button high. If it isn't, the program shows its own icons.

If the picture has more than 24 bits for each pixel, its alpha channel is used. Otherwise the colour FF00FF (red and blue full, no green) is see-through.

## Open questions and notes

- Changed versions of eMule may read other names. They weren't looked at.

## Sources

- Date: no source
- [emule.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/emule.cpp)
- [MuleToolBarCtrl.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/MuleToolBarCtrl.cpp)
- [EnBitmap.cpp](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/EnBitmap.cpp)
- [emuleDlg.h](https://github.com/can2020/eMule0.50a-Sources/blob/373d0e5780006dcc16917c02a7d53beece9c83c5/srchybrid/emuleDlg.h)
