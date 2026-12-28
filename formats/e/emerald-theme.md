---
id: emerald-theme
name: "Emerald theme"
also_known_as: ["Compiz window decoration"]
kinds: ["document, catalogue or container"]
extensions: ["emerald"]
mime_types: []
platforms: ["Linux"]
developers: ["Quinnstorm", "David Reveman"]
first_released: "<=2006"
date_basis: "sourced limit: the oldest year in the source code"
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

# Emerald theme

Window frames for Emerald, which draws the frames for the window manager Compiz. A theme is a packed folder with one text file and some PNG pictures. The text file chooses a drawing module and gives colours for it. With one of the modules the frame is made of pictures.

## How to recognise it

A file ending in `.emerald` is a tar archive packed with gzip. It holds a file `theme.ini` and usually pictures named `buttons.close.png`, `buttons.max.png` and so on, without a folder around them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Emerald](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/src/main.c) (C) | reads |
| [Emerald Theme Manager](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/themer/main.c) (C) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Default theme.ini](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/defaults/theme/theme.ini), an example
- [Theme manager](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/themer/main.c), how the archive is packed and unpacked
- [Loading of the theme](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/src/main.c)

## Samples

- [76 `.emerald` files](https://github.com/compiz-reloaded/emerald-themes/tree/b01e7ed2ccc839bdc9e58c41713021f413f9fa87/themes), a collection for the program

## Original software

[Emerald](https://github.com/compiz-reloaded/emerald) and Emerald Theme Manager, free. They need Compiz.

## Related formats

- [PNG](../p/png.md), the form of the pictures
- [Metacity theme](../m/metacity-theme.md), [Xfwm4 theme](../x/xfwm4-theme.md), [Openbox theme](../o/openbox-theme.md) and [Aurorae window decoration](../a/aurorae-theme.md), of other window managers

## Technical specification

### Archive

The manager makes it with `tar -czf` from inside the theme folder, so the names begin with `./`. When it reads a theme it unpacks the archive into `~/.emerald/themes/<name>/`, where the name is that of the file without `.emerald`.

### theme.ini

The file has parts in square brackets with lines `key=value`.

| Part | Contents |
|---|---|
| `[theme]` | `creator`, `description`, `theme_version`, `suggested`, and `version`, the version of Emerald |
| `[engine]` | `engine`, the drawing module: `legacy`, `line`, `oxygen`, `pixmap`, `truglass`, `vrunner` or `zootreeves` |
| `[engine_version]` | version of that module |
| `[<module>_settings]` | colours and shapes for one module |
| `[buttons]` | `use_pixmap_buttons`, `use_button_glow`, places and colours of the buttons |
| `[titlebar]` | colours and font of the title; `title_object_layout`, the order of the buttons |
| `[borders]` | `top`, `bottom`, `left` and `right` |
| `[shadow]` | colour, opacity, radius and place |

The part of a module that isn't in use may stay in the file.

In `title_object_layout` letters stand for the objects: `C` close, `N` minimize, `X` maximize, `F` full screen, `H` help, `M` menu, `T` text, `I` icon, `S` shade, `U` above and `Y` sticky. Two colons divide the title bar into left, middle and right. A number in brackets is a gap: `I(30):T:N(2)X(2)C:`.

### Buttons

With `use_pixmap_buttons` each button has a picture `buttons.<name>.png`. The names are `close`, `max`, `restore`, `min`, `help`, `menu`, `shade`, `unshade`, `above`, `unabove`, `sticky`, `unsticky` and `supermax`.

A picture holds six states side by side, all of the same width: window in use, the same under the pointer, the same pressed, and then the three for other windows.

`buttons.glow.png` and `buttons.inactive_glow.png` hold the glow around a button under the pointer, 12 pictures side by side.

### Frame pictures

The module `pixmap` takes its pictures from `pixmaps.active_<place>.png` and `pixmaps.inactive_<place>.png`. The places are `top`, `top_left`, `top_right`, `left`, `right`, `bottom`, `bottom_left`, `bottom_right`, `title`, `title_left` and `title_right`. For each, a key such as `active_top_use_scaled` says whether the picture is stretched instead of repeated.

The module `zootreeves` can use `pixmaps.titlebar.png`, `pixmaps.titlebarpart.png` and `pixmaps.buttonpart.png`.

A theme can also hold `theme.screenshot.png`, a picture for the list in the theme manager.

## Open questions and notes

- The program also loads drawing modules from the user's own folder `~/.emerald/engines`. A theme can therefore name one that isn't in the list above.

## Sources

- Date: the head of [main.c](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/src/main.c), which names 2006
- [Emerald: AUTHORS](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/AUTHORS)
- [Emerald: pixmap.c](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/engines/pixmap.c), [zootreeves.c](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/engines/zootreeves.c), [emerald.c](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/libengine/emerald.c), [titlebar.h](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/include/titlebar.h) and [README](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/README.md)
- [Default theme.ini](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/defaults/theme/theme.ini)
- [Theme manager](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/themer/main.c)
- [Loading of the theme](https://github.com/compiz-reloaded/emerald/blob/826408b829d57b35480e3f53573cf1f1180a4779/src/main.c)
