---
id: grub-theme
name: "GRUB theme"
also_known_as: ["GRUB 2 graphical menu theme", "theme.txt"]
kinds: ["document, catalogue or container"]
extensions: ["txt"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: []
first_released: "2010"
date_basis: "sourced; first release of the program with graphical menus"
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

# GRUB theme

The look of the menu in which GRUB 2 lets you choose a system when the computer starts. A text file describes the screen: a background picture, the list of systems, labels and a bar for the remaining time. Boxes are put together from nine small pictures.

## How to recognise it

A text file, usually called `theme.txt`, with lines `name: "value"` and blocks such as `+ boot_menu { … }`. Beside it are PNG pictures with endings `_nw.png`, `_c.png` and so on, and often fonts with the ending `.pf2`.

## Versions and variants

- **1.98**, of March 2010, was the first version with a graphical menu.
- **2.00** was the first with an official theme, `starfield`.

## What opens it

| Program | What it does |
|---|---|
| [GRUB](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/gfxmenu/theme_loader.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GRUB manual, chapter on the theme file](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/docs/grub.texi) (source text of the manual)
- [theme_loader.c](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/gfxmenu/theme_loader.c), the reader
- [The theme starfield](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/themes/starfield/theme.txt), an example that comes with the program

## Samples

- [The theme `starfield`](https://github.com/rhboot/grub2/tree/2030abb30f9d37e50225cad7f4015ed4ada39f7c/themes/starfield), text file and pictures

## Original software

[GNU GRUB 2](https://www.gnu.org/software/grub/), a free boot loader.

## Related formats

- [GRUB PF2 font](../g/grub-pf2-font.md), the fonts of a theme
- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [TGA](../t/tga.md), the picture forms that GRUB reads
- [gfxboot font](../g/gfxboot-font.md) and [Plymouth theme](../p/plymouth-theme.md)

## Technical specification

### Text file

A line that begins with `#` is a comment. There are two kinds of statement: settings for the whole screen and parts of the screen.

A colour is `#RRGGBB`, `#RGB`, three decimal numbers with commas, or an SVG colour name in small letters. A font is named in full, for example `"DejaVu Sans Regular 12"`. It must have been loaded before.

### Settings for the whole screen

These have the form `name: value`.

| Name | Meaning |
|---|---|
| `title-text`, `title-font`, `title-color` | line at the top of the screen |
| `desktop-image` | background picture |
| `desktop-image-scale-method` | `stretch` (usual), `crop`, `padding`, `fitwidth`, `fitheight` |
| `desktop-image-h-align`, `desktop-image-v-align` | place of a picture that isn't stretched: `left`, `center`, `right`, and `top`, `center`, `bottom` |
| `desktop-color` | background without a picture |
| `terminal-box`, `terminal-border` | frame of the command line |
| `terminal-left`, `terminal-top`, `terminal-width`, `terminal-height` | its place |
| `terminal-font` | its font |
| `message-font`, `message-color`, `message-bg-color` | no longer used |

An unknown name is an error.

### Parts of the screen

A part is written `+ kind { name = value … }`. A value is a word, a text in quotation marks or a group in brackets.

| Kind | What it is |
|---|---|
| `boot_menu` | list of systems |
| `label` | line of text |
| `image` | picture |
| `progress_bar` | bar |
| `circular_progress` | circle of marks around a picture |
| `canvas` | group whose parts are placed freely |
| `hbox`, `vbox` | group whose parts are side by side, or below each other |

Every part can have `left`, `top`, `width`, `height` and `id`. A size is a number of pixels, a part of the whole such as `50%`, or both: `100%-25`. A label, bar or circle with the `id` `__timeout__` shows the time until the first system starts by itself.

Some properties of the list of systems are `item_font`, `item_color`, `item_height`, `item_spacing`, `icon_width`, `icon_height`, `menu_pixmap_style`, `item_pixmap_style`, `selected_item_pixmap_style`, `scrollbar_frame` and `scrollbar_thumb`.

### Boxes from nine pictures

A name with a star, such as `menu_*.png`, stands for nine files. The star is replaced by the place.

| | | |
|---|---|---|
| `nw` | `n` | `ne` |
| `w` | `c` | `e` |
| `sw` | `s` | `se` |

The corners keep their size. The sides are stretched along the edge and `c` fills the middle. A missing file leaves its place empty.

### Icons

An entry of the menu has classes, given in GRUB's own settings. For each class in turn the program looks for `icons/<class>.png` in the folder of the theme, and then in a folder that the variable `icondir` names. The icon is brought to `icon_width` by `icon_height`.

## Open questions and notes

- The manual doesn't list `terminal-font`. The program reads it, and the example theme uses it.

## Sources

- Date: [GRUB: NEWS](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/NEWS)
- [GRUB: icon_manager.c](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/gfxmenu/icon_manager.c) and [widget-box.c](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/gfxmenu/widget-box.c)
- [List of picture readers in GRUB](https://github.com/rhboot/grub2/tree/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/video/readers)
- [GRUB manual, chapter on the theme file](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/docs/grub.texi)
- [theme_loader.c](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/grub-core/gfxmenu/theme_loader.c)
- [The theme starfield](https://github.com/rhboot/grub2/blob/2030abb30f9d37e50225cad7f4015ed4ada39f7c/themes/starfield/theme.txt)
