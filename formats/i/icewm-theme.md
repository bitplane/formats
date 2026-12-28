---
id: icewm-theme
name: "IceWM theme"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["theme"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Marko Maček"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# IceWM theme

The look of IceWM, a window manager for the X Window System. A theme is a folder with a text file of settings and small pictures for the frames, titles, buttons, menus and the taskbar.

## How to recognise it

- The folder holds `default.theme` and often more files ending in `.theme`, each a variant of the theme.
- The text file has lines `Name=value`, for example `Look="flat"`, `BorderSizeX=5` or `ColorActiveTitleBar="rgb:00/00/A0"`.
- The pictures have fixed names such as `titleAS.xpm`.

## Versions and variants

The setting `Look` says how the program draws: `flat`, `metal`, `pixmap`, `gtk`, `win95`, `motif`, `warp3`, `warp4` or `nice`. The number of settings and pictures has grown with the program. Its [list of changes](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/CHANGES) names "some themes capability" for version 0.8.8 and themes with pictures for 0.8.10. Since 0.9.51 (1999) a theme can have several `.theme` files. The page describes the source code named below.

## What opens it

| Program | What it does |
|---|---|
| IceWM | uses the theme |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The manual](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/doc/icewm.md) has a chapter on themes.
- [wpixres.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wpixres.cc) is the program's own list of pictures.
- [wmtitle.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wmtitle.cc) and [wmbutton.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wmbutton.cc) draw them.
- [themable.h](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/themable.h) lists the settings.

## Samples

- [CrystalBlue](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/lib/themes/CrystalBlue/default.theme) is one of the themes that come with the program.
- [themes.ice-wm.org](https://themes.ice-wm.org) leads to more than 450 themes by users.
- The project has a [collection of themes](https://github.com/ice-wm/themes/tree/63c255a9a06f9af6d80de5234c73ddbb30c24c6b).

## Original software

- [IceWM](https://ice-wm.org), free software
- [Version 0.8.9](https://www.ibiblio.org/pub/Linux/X11/window-managers/) of October 1997 is the oldest source code that was found, `icewm-0.8.9.src.tar.gz`

None of them was opened for this page.

## Related formats

- Themes of other window managers: [Fluxbox](../f/fluxbox-style.md), [Openbox](../o/openbox-theme.md), [Xfwm4](../x/xfwm4-theme.md), [Metacity](../m/metacity-theme.md), [Emerald](../e/emerald-theme.md) and [Aurorae](../a/aurorae-theme.md).
- [XPM](../x/xpm.md) and [PNG](../p/png.md) for the pictures.
- [LiteStep Theme](../l/litestep-theme.md) and [WindowBlinds skin (UIS)](../w/windowblinds-skin.md) do the same for Windows.

## Technical specification

**Names of the pictures**

The ending is `.xpm`. If no such file is there, a `.png` file of the same name is taken.

`A` stands for the active window, `I` for all others.

| Name | Part |
|---|---|
| `frame` + `A` or `I` + `T`, `L`, `R`, `B` | top, left, right and bottom edge |
| `frame` + `A` or `I` + `TL`, `TR`, `BL`, `BR` | the corners |
| `dframe` … | the same for dialogue windows |
| `title` + `A` or `I` + one letter | parts of the title bar, below |
| `close`, `depth`, `maximize`, `minimize`, `restore`, `hide`, `rollup`, `rolldown` + `A`, `I` or `O` | buttons. `O`: the pointer is above it. Without a letter the picture stands in for `I` |
| `menuButton` + `A`, `I` or `O` | behind the icon at the left of the title |
| `menubg`, `menusel`, `menusep` | menu: background, chosen line, separator |
| `logoutbg`, `switchbg`, `listbg`, `dialogbg` | backgrounds of the program's own windows |
| `buttonA`, `buttonI` | buttons in the program's own windows |

**Title bar, from left to right**

| Letter | Part |
|---|---|
| `J` | far left |
| `L` | left |
| `S` | between, repeated |
| `P` | before the text |
| `T` | under the text, repeated |
| `M` | after the text |
| `B` | the rest, repeated |
| `R` | right |
| `Q` | far right |

**Folders inside the theme**

| Folder | Pictures |
|---|---|
| `taskbar` | `taskbarbg`, `taskbuttonbg`, `taskbuttonactive`, `taskbuttonminimized`, `toolbuttonbg`, `workspacebuttonbg`, `workspacebuttonactive`, `start`, `windows`, `desktop`, `collapse`, `expand` |
| `mailbox` | `mail`, `nomail`, `errmail`, `unreadmail`, `newmail` |
| `ledclock` | `n0` to `n9`, `space`, `colon`, `slash`, `dot`, `a`, `p`, `m`, `percent` |
| `cursors` | the pointers, for example `left`, `right` and `move` |

**Button pictures**

In the looks `pixmap`, `metal`, `flat` and `gtk` one picture holds two states: the upper half is the normal button, the lower half the pressed one.

**Settings that change how pictures are used**

- `Gradients` lists names of pictures that are stretched. All others are repeated.
- `TitleButtonsSupported` lists the buttons the theme has, one letter for each.
- Colours are written `rgb:RR/GG/BB` with hexadecimal numbers.

## Open questions and notes

- The collection has no page of its own for the older themes of other window managers. IceWM's manual was not searched for ways to change them over.
- For the look `warp4` the pressed half is taken in another way, with a fixed distance of 20 rows. It was not followed further.

## Sources

- Date: [the list of changes](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/CHANGES) for 0.8.8, and [the entry of version 0.8.9](https://www.ibiblio.org/pub/Linux/X11/window-managers/icewm-0.8.9.lsm) of 20 October 1997
- Author: [IceWM's own site](https://ice-wm.org)
- [IceWM: manual](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/doc/icewm.md)
- [IceWM: wpixres.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wpixres.cc)
- [IceWM: wmtitle.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wmtitle.cc)
- [IceWM: wmbutton.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/wmbutton.cc)
- [IceWM: themes.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/themes.cc)
- [IceWM: themable.h](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/themable.h)
- [IceWM: theminst.cc](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/src/theminst.cc)
- [CrystalBlue: default.theme](https://github.com/ice-wm/icewm/blob/1d93c1ecd779f34d6dccfd6c4b0808d4cc1599b8/lib/themes/CrystalBlue/default.theme)
