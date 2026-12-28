---
id: freedesktop-icon-theme
name: "freedesktop.org icon theme"
also_known_as: ["icon theme", "index.theme"]
kinds: ["document, catalogue or container", "icon or cursor"]
extensions: ["theme", "icon"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Alexander Larsson", "Frans Englich"]
first_released: "2002"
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

# freedesktop.org icon theme

A set of icons that all belong to one style, for the desktops of Linux and other Unix systems. It is a folder tree with one text file that says which folder holds icons of which size. Programs ask for an icon by its name and size and get the file that fits best.

## How to recognise it

A folder with a file `index.theme` that begins with `[Icon Theme]`. Below it are folders such as `48x48/apps` with `.png`, `.svg` or `.xpm` files. The basic theme, which every system should have, is called `hicolor`.

## Versions and variants

- **Version 0.1** is of 22 April 2002, version 0.13 of 2 July 2013. The specification lists what each one changed.
- **`Scale` and `ScaledDirectories`** were added for screens with very small pixels. Programs without them see only the other folders.
- **Groups and keys that begin with `X-`** belong to one desktop, for example `X-KDE Icon Theme`.

## What opens it

| Program | What it does |
|---|---|
| [GTK](https://github.com/GNOME/gtk/blob/8b6227d6c169908eb3e8818d0855061f401ae20c/gtk/gtkicontheme.c) (C) | reads |

## Documentation

- [Icon Theme Specification, version 0.13](https://specifications.freedesktop.org/icon-theme-spec/latest/), 2013

## Samples

- [Oxygen icons](https://github.com/KDE/oxygen-icons) of KDE
- [Adwaita icon theme](https://github.com/GNOME/adwaita-icon-theme) of GNOME

## Original software

None. The format is a rule that several desktops follow.

## Related formats

- [PNG](../p/png.md), [Scalable Vector Graphics](../s/scalable-vector-graphics.md) and [XPM](../x/xpm.md), the three forms of the icons
- [Xcursor](../x/xcursor.md), pictures of the pointer
- [Freedesktop.org thumbnail](../f/freedesktop-thumbnail.md), another rule of the same project
- [Kvantum theme](../k/kvantum-theme.md) and [Plasma style](../p/plasma-style.md), for other parts of the desktop

## Technical specification

### index.theme

The file is text in UTF-8 with groups in square brackets and lines `key=value`. The first group is `Icon Theme`.

| Key | Meaning | Required |
|---|---|---|
| `Name`, `Comment` | for people, in several languages if wanted | yes |
| `Directories` | the folders with icons, with commas between them | yes |
| `ScaledDirectories` | further folders, whose `Scale` isn't 1 | no |
| `Inherits` | themes in which to look for missing icons | no |
| `Hidden` | don't offer the theme for choosing | no |
| `Example` | name of an icon that shows the style | no |

For each folder there is a group with the folder's path as its name.

| Key | Meaning | If missing |
|---|---|---|
| `Size` | size of the icons in pixels at scale 1 | required |
| `Scale` | how much larger the pictures are than the size says | 1 |
| `Context` | what the icons are for, such as `Actions`, `Devices`, `FileSystems` or `MimeTypes` | |
| `Type` | `Fixed`, `Scalable` or `Threshold` | `Threshold` |
| `MinSize`, `MaxSize` | smallest and largest size for `Scalable` | `Size` |
| `Threshold` | greatest difference in size for `Threshold` | 2 |

With size 48 and scale 2 a picture has 96 by 96 pixels.

### Extra file for one icon

An icon `name.png` can have a text file `name.icon` beside it, with a group `Icon Data`.

| Key | Meaning |
|---|---|
| `DisplayName` | name for people |
| `EmbeddedTextRectangle` | area x0,y0,x1,y1 in which a file manager can write the beginning of a text file |
| `AttachPoints` | points for small signs on the icon, with a stroke between them |

Places count from the upper left corner in pixels. In an SVG icon they are in a field of 1000 by 1000.

### How an icon is found

1. The program looks through the folders of the theme for one that suits the size, and there for the name with `.png`, `.svg` and `.xpm`, in this order.
2. If there is none it takes the icon with that name whose size is nearest.
3. If the theme has no icon of that name, the themes in `Inherits` follow, and `hicolor` last.
4. At the very end it looks for a file that lies outside all themes.

A theme can be spread over several places. The program looks in `~/.icons`, in `icons` of each system data folder and in `/usr/share/pixmaps`.

## Open questions and notes

- The specification names SVG as an optional form. A program that can't read it leaves those files out.
- The names of the icons themselves are set down in another specification, which was not opened for this page.
- The two developers named here are the authors of the specification.

## Sources

- Date: the list of versions at the end of the specification
- [GTK: gtkicontheme.c](https://github.com/GNOME/gtk/blob/8b6227d6c169908eb3e8818d0855061f401ae20c/gtk/gtkicontheme.c)
- [Icon Theme Specification, version 0.13](https://specifications.freedesktop.org/icon-theme-spec/latest/)
