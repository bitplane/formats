---
id: openbox-theme
name: "Openbox theme"
also_known_as: ["themerc"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix"]
developers: []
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
needs: ["date", "samples", "specification"]
---

# Openbox theme

The look of Openbox, a window manager for the X desktop. A text file names colours, borders and fill patterns, which the program draws itself. The signs on the window buttons are small black and white pictures beside it, coloured by the text file.

## How to recognise it

A folder with a subfolder `openbox-3`, and in that a file `themerc` without an ending. The file has lines `key: value` with keys such as `window.active.title.bg` and `menu.items.bg`. The pictures beside it are `.xbm` files named `close.xbm`, `max.xbm` and so on.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Openbox](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/obrender/theme.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [theme.c](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/obrender/theme.c), the program's reader
- [The theme Bear2](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/themes/Bear2/openbox-3/themerc), an example that comes with the program

## Samples

None recorded yet.

## Original software

Openbox, a free window manager.

## Related formats

- [XBM](../x/xbm.md), the form of the button pictures
- [Fluxbox style](../f/fluxbox-style.md), [IceWM theme](../i/icewm-theme.md), [Xfwm4 theme](../x/xfwm4-theme.md), [Metacity theme](../m/metacity-theme.md) and [Emerald theme](../e/emerald-theme.md), of other window managers

## Technical specification

### Where the file is

The program looks for `<name>/openbox-3/themerc` in `~/.themes` and then in the `themes` folder of each data directory. If it finds none it takes the name as a path and looks for `themerc` there.

### The text file

The file is one of X resources: `key: value`, comments after `!`, and `*` in a key for any parts.

An area such as a title bar has a row of words as its value.

| Choice | Words |
|---|---|
| None | `parentrelative` lets the area below show through, where that is allowed |
| Colouring | `gradient`, otherwise one colour |
| Direction of a gradient | `crossdiagonal`, `pyramid`, `mirrorhorizontal`, `horizontal`, `splitvertical`, `vertical`; `diagonal` if none is given |
| Surface | `sunken`, `flat`, `raised`; raised if none is given, but flat with `parentrelative` |
| Border | `border`, only looked at on a flat surface |
| Edge | `bevel2`, otherwise bevel 1; only on a surface that is not flat |
| Lines | `interlaced` |

The colours follow in keys of their own, made by adding to the key of the area.

| Ending | Meaning | If missing |
|---|---|---|
| `.color` | main colour | black |
| `.colorTo` | other end of a gradient | black |
| `.border.color` | border | black |
| `.interlace.color` | every other line | black |
| `.color.splitTo`, `.colorTo.splitTo` | further colours of `splitvertical` | main colour with a quarter added to each part, and `colorTo` with a sixteenth added, up to 255 |
| `.highlight`, `.shadow` | strength of the light and dark edge | set by the program |

Some of the sizes:

| Key | If missing |
|---|---|
| `window.handle.width` | 6 |
| `padding.width` | 3 |
| `padding.height` | the same as the width |
| `border.width` | 1 |
| `menu.separator.width` | 1 |
| `menu.overlap` | 0; may be from -100 to 100 |

### The button pictures

Each is an XBM file whose set bits are painted in a colour from the text file, such as `window.active.button.unpressed.image.color`. The cleared bits stay as they are. A hot spot in the file is ignored.

| File | Button |
|---|---|
| `close.xbm` | close |
| `max.xbm` | fill the screen |
| `iconify.xbm` | hide |
| `desk.xbm` | show on all desktops |
| `shade.xbm` | roll up to the title bar |
| `bullet.xbm` | arrow of a menu entry with a menu behind it |

For the buttons more pictures can follow, with `_toggled`, `_pressed`, `_disabled`, `_hover`, `_pressed_toggled` or `_hover_toggled` before the dot. A missing one of these falls back to the plain picture or the toggled one. If the plain picture is missing too the program has its own signs of 6 by 6 pixels, and an arrow of 4 by 7 pixels for `bullet`.

## Open questions and notes

- The program's list of changes doesn't give dates, so no year is stated here.
- Themes are also passed on as one packed file. How that is built was not looked up.
- Still to find: the packed form that the settings program installs

## Sources

- Date: no source
- [Openbox: CHANGELOG](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/CHANGELOG)
- [theme.c](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/obrender/theme.c)
- [The theme Bear2](https://github.com/danakj/openbox/blob/3a2fbc65186c54855915490ec3d0b4b2ddc079ea/themes/Bear2/openbox-3/themerc)
