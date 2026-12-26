---
id: metacity-theme
name: "Metacity theme"
also_known_as: ["Marco theme", "metacity-theme-1.xml"]
kinds: ["document, catalogue or container"]
extensions: ["xml"]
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
opened_by: "open tool"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Metacity theme

A description of window frames in XML, made for Metacity, the window manager of GNOME 2. It is a small drawing language: a theme lists shapes, colour changes and pictures, and the places are written as sums with the size of the window. Marco, the window manager of the MATE desktop, reads it too.

## How to recognise it

A file `metacity-theme-1.xml`, `metacity-theme-2.xml` or `metacity-theme-3.xml` in a folder `metacity-1`. The outermost element is `metacity_theme`.

## Versions and variants

- **Format 1** has the basic elements.
- **Format 2** adds round corners of any radius, hidden buttons, colour constants, icons from the icon theme and six more buttons: shade, above and stick, each with its opposite.
- **Format 3** adds the attribute `version`, which any element can have. It names the format that is needed, for example `>= 3.1`. A program that doesn't have it leaves the element out.
- **Formats 3.1 to 3.5** are small steps after that. They add among other things names for the place of the title, styles for attached windows, single backgrounds for the buttons and colours from the GTK theme with a replacement.

The folder is called `metacity-1` for all of them. A theme may have a file for each main format. The program tries 3, then 2, then 1.

## What opens it

| Program | What it does |
|---|---|
| [Metacity](https://github.com/GNOME/metacity/blob/d162af1f89316096e31857795fd848c0a7db88f3/libmetacity/meta-theme-metacity.c) (C) | reads, up to format 3.4 |
| [Marco](https://github.com/mate-desktop/marco/blob/c418945a149adc14df89cba3ae5bb7a9d5201c87/doc/theme-format.txt) (C) | reads, up to format 3.5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Marco: theme-format.txt](https://github.com/mate-desktop/marco/blob/c418945a149adc14df89cba3ae5bb7a9d5201c87/doc/theme-format.txt), what each format adds
- [marco-theme.dtd](https://github.com/mate-desktop/marco/blob/c418945a149adc14df89cba3ae5bb7a9d5201c87/doc/marco-theme.dtd), a DTD for format 1
- [meta-theme-metacity.c](https://github.com/GNOME/metacity/blob/d162af1f89316096e31857795fd848c0a7db88f3/libmetacity/meta-theme-metacity.c), Metacity's reader

## Samples

None recorded yet.

## Original software

Metacity, a free window manager.

## Related formats

- [PNG](../p/png.md) and [Scalable Vector Graphics](../s/scalable-vector-graphics.md), pictures that a theme can hold
- [Xfwm4 theme](../x/xfwm4-theme.md), [Openbox theme](../o/openbox-theme.md), [Emerald theme](../e/emerald-theme.md) and [Aurorae window decoration](../a/aurorae-theme.md), of other window managers
- [Cinnamon theme](../c/cinnamon-theme.md), of another desktop

## Technical specification

### Elements

| Element | Contents |
|---|---|
| `info` | `name`, `author`, `copyright`, `date`, `description` |
| `constant` | a number with a name, in format 2 also a colour |
| `frame_geometry` | the sizes: `distance`, `border` and `aspect_ratio` |
| `draw_ops` | a list of drawing steps with a name |
| `frame_style` | which drawing goes to which part (`piece`) and which `button` and state |
| `frame_style_set` | which style a window has when it is in use, filling the screen or rolled up (`frame`) |
| `window` | which set belongs to a kind of window |
| `fallback` | pictures for windows without an icon |

`menu_icon` is still accepted, but nothing is done with it.

### Drawing steps

| Step | What it draws |
|---|---|
| `line`, `rectangle`, `arc` | simple shapes |
| `clip` | limits the steps after it |
| `tint` | a colour with an alpha value |
| `gradient` | a run of two or more colours, with an alpha value if wanted |
| `image` | a picture file |
| `icon` | the icon of the window |
| `title` | the text |
| `gtk_arrow`, `gtk_box`, `gtk_vline` | parts drawn by the GTK theme |
| `include` | another list of steps |
| `tile` | another list, repeated |

A place or size is a sum in text form, with `+`, `-`, `*`, `/`, `%`, the words `` `max` `` and `` `min` `` between backquotes, brackets, numbers, constants and names such as `width` and `height`.

A colour is a name, `#RRGGBB`, a colour of the GTK theme such as `gtk:bg[NORMAL]`, or a mixture `blend/first/second/0.5`.

A picture may be any file that the library gdk-pixbuf reads. It lies in the folder of the theme. From format 2 on, `theme:` before the name takes an icon of the icon theme instead.

A button has three states: `normal`, `pressed` and `prelight`, when the pointer is on it.

## Open questions and notes

- The newest formats differ between programs. Marco's text describes 3.5, which adds a button for the program menu. The Metacity source seen here stops at 3.4.
- Marco's text says that the button for the program menu was only used by Mutter, another window manager of GNOME. Mutter's own source was not opened.
- Still to find: which programs read which version

## Sources

- Date: no source
- [Marco: theme-format.txt](https://github.com/mate-desktop/marco/blob/c418945a149adc14df89cba3ae5bb7a9d5201c87/doc/theme-format.txt)
- [marco-theme.dtd](https://github.com/mate-desktop/marco/blob/c418945a149adc14df89cba3ae5bb7a9d5201c87/doc/marco-theme.dtd)
- [meta-theme-metacity.c](https://github.com/GNOME/metacity/blob/d162af1f89316096e31857795fd848c0a7db88f3/libmetacity/meta-theme-metacity.c)
