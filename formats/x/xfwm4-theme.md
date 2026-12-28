---
id: xfwm4-theme
name: "Xfwm4 theme"
also_known_as: ["Xfce window manager theme"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Olivier Fourdan"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the oldest package of the program that was found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Xfwm4 theme

The window frames of the Xfce desktop, drawn by its window manager Xfwm4. A theme is a folder of small pictures, one for each part of the frame and each state of a button, with a text file for colours and distances.

## How to recognise it

A folder with a subfolder `xfwm4`. It holds pictures with fixed names, such as `close-active.xpm`, `title-3-active.xpm` and `bottom-left-inactive.xpm`, and often a text file `themerc` with lines `key=value`.

## Versions and variants

- **4.0**: XPM pictures only.
- **From 4.2 on** a PNG picture of the same name, if there is one, is laid over the XPM picture.
- **From 4.6 on** a button can have a further picture for the time when the mouse is over it.
- **From 4.14.1 on** `frame_border_top` in the text file cuts off part of the upper edge of a window that fills the screen.
- **From 4.20 on** pictures with `-stretch` at the end of the name are stretched. Before that, all were repeated.

## What opens it

| Program | What it does |
|---|---|
| [Xfwm4](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/settings.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [settings.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/settings.c) and [mypixmap.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/mypixmap.c), the program's readers
- [The default theme](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/themes/default/themerc)
- [Xfwm4 Window Component and Theming how-to](https://wiki.xfce.org/howto/xfwm4_theme), the makers' guide

## Samples

- [Six themes](https://github.com/xfce-mirror/xfwm4/tree/24e2847ffa78172ee86d0a379e2229c053a1ed38/themes) that come with the program: `daloa`, `default`, two larger forms of `default`, `kokodi` and `moheli`

## Original software

[Xfwm4](https://github.com/xfce-mirror/xfwm4), the free window manager of Xfce.

## Related formats

- [XPM](../x/xpm.md), [PNG](../p/png.md) and [Scalable Vector Graphics](../s/scalable-vector-graphics.md), forms of the pictures
- [Metacity theme](../m/metacity-theme.md), [Openbox theme](../o/openbox-theme.md), [Emerald theme](../e/emerald-theme.md) and [IceWM theme](../i/icewm-theme.md), of other window managers

## Technical specification

### Pictures

| Name | Part |
|---|---|
| `title-1` to `title-5` | title bar, from left to right |
| `top-1` to `top-5` | upper edge of the title bar, in the same five parts |
| `title-…-stretch` | one picture stretched over the whole title bar |
| `left`, `right`, `bottom` | sides |
| `top-left`, `top-right`, `bottom-left`, `bottom-right` | corners |
| `menu`, `stick`, `shade`, `hide`, `maximize`, `close` | buttons |

A frame part is followed by `-active` for the window in use or `-inactive` for the others: `title-1-active`. The stretched title picture is `title-active-stretch` or `title-inactive-stretch`. Sides and corners can also have a form that is stretched instead of repeated, named `left-active-stretch`.

A button is followed by one of eight states: `active`, `inactive`, `prelight` (under the pointer), `pressed`, and the same four with `toggled-` before them, as in `maximize-toggled-pressed`.

In the title bar parts 2 and 4 keep their own width. Part 3 lies under the text. Parts 1 and 5 fill the rest at the sides. If a `top` picture is missing the `title` picture of that part is used in its place.

### Files for one picture

For each name the program first looks for `.xpm`. Then it takes the first it finds of `.svg`, `.png`, `.gif`, `.jpg` and `.bmp` and lays it over the XPM picture, with the upper left corners together. Either one alone is enough.

The XPM pictures can follow the colours of the desktop. An XPM colour can have a name as symbol, the entry `s`. If that name is one of those below, the program puts in the colour set by the theme or by the desktop. The fixed colour in the file is then not used.

| Symbols | Meaning |
|---|---|
| `active_text_color`, `active_text_color_2` | title text |
| `active_text_shadow_color` | shadow of the text |
| `active_border_color` | border |
| `active_color_1`, `active_color_2` | areas |
| `active_hilight_1`, `active_hilight_2` | light edges |
| `active_shadow_1`, `active_shadow_2` | dark edges |
| `active_mid_1`, `active_mid_2` | tones between |

The same names exist with `inactive_`.

### The text file

`themerc` can give a colour to each of these symbols, also by naming another symbol. Its other keys are settings such as:

| Key | Meaning |
|---|---|
| `button_layout` | order of the buttons and the title, a letter each |
| `button_offset`, `button_spacing` | distances of the buttons |
| `full_width_title` | whether the title bar's middle part fills the width |
| `title_alignment` | `left`, `center` or `right` |
| `title_shadow_active`, `title_shadow_inactive` | shadow of the text |
| `title_vertical_offset_active`, `title_vertical_offset_inactive`, `title_horizontal_offset` | place of the text |
| `frame_border_top` | height of the upper edge |
| `shadow_delta_x`, `shadow_delta_y`, `shadow_delta_width`, `shadow_delta_height`, `shadow_opacity` | shadow of the window |
| `show_app_icon` | whether the menu button shows the program's icon |

A line may be up to about 250 characters long.

## Open questions and notes

- A theme folder may hold themes for other programs too, in folders beside `xfwm4`.

## Sources

- Date: [Debian: list of changes of the package xfwm4](https://tracker.debian.org/media/packages/x/xfwm4/changelog-4.18.0-1), whose oldest entry is of 27 November 2002
- [Xfwm4 Window Component and Theming how-to](https://wiki.xfce.org/howto/xfwm4_theme)
- [Xfwm4: display.h](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/display.h), [parserc.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/parserc.c) and [frame.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/frame.c)
- [settings.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/settings.c)
- [mypixmap.c](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/src/mypixmap.c)
- [The default theme](https://github.com/xfce-mirror/xfwm4/blob/24e2847ffa78172ee86d0a379e2229c053a1ed38/themes/default/themerc)
