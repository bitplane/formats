---
id: plasma-style
name: "Plasma style"
also_known_as: ["Plasma theme", "desktop theme"]
kinds: ["document, catalogue or container", "vector"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["KDE"]
first_released: "2008"
date_basis: "sourced; first release of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Plasma style

The look of the panels, dialogs and small programs of the KDE Plasma desktop. A style is a folder of SVG files. The desktop takes each part of a button or background from its file by the name of the element, so the parts can lie anywhere in the drawing.

## How to recognise it

A folder below `plasma/desktoptheme` with a file `metadata.json` or, in older ones, `metadata.desktop`. Beside it are folders such as `dialogs` and `widgets` with `.svg` or `.svgz` files.

## Versions and variants

- **From KDE Frameworks 6 on** the name and author are in `metadata.json` and the settings in `plasmarc`.
- **Before that** both were in `metadata.desktop`.

## What opens it

| Program | What it does |
|---|---|
| [KDE Plasma](https://github.com/KDE/libplasma/blob/143839927ad5b566b616326163f6cc2451e1d5cd/src/plasma/private/theme_p.cpp) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Location, structure and definition](https://develop.kde.org/docs/plasma/theme/theme-details/), the makers' guide
- [Theme elements](https://develop.kde.org/docs/plasma/theme/theme-elements/), a list of all files and names
- [Background SVG format](https://develop.kde.org/docs/plasma/theme/background-svg/) and [System and accent colours](https://develop.kde.org/docs/plasma/theme/theme-colors/)

## Samples

- [Four styles](https://github.com/KDE/libplasma/tree/143839927ad5b566b616326163f6cc2451e1d5cd/src/desktoptheme) of KDE: `breeze`, `breeze-dark`, `breeze-light` and `oxygen`

## Original software

KDE Plasma. A style is chosen in its system settings.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), the form of the pictures
- [Aurorae window decoration](../a/aurorae-theme.md), window frames of the same desktop
- [Kvantum theme](../k/kvantum-theme.md), the look of the windows' contents
- [SuperKaramba theme](../s/superkaramba-theme.md), for an older kind of small programs

## Technical specification

### Folder

| Name | Contents |
|---|---|
| `metadata.json` | name, author, version; `Id` is the name of the folder |
| `plasmarc` | settings |
| `colors` | colours, in the form of a KDE colour scheme |
| `dialogs/` | background of dialogs |
| `widgets/` | buttons, arrows, meters, clock, panel and other parts |
| `icons/` | icons |
| `opaque/` | pictures for a screen without transparency |
| `translucent/` | pictures for when the window manager blurs what is behind |
| `wallpapers/` | background pictures |

Every picture may be missing. The desktop then takes that of its own style Breeze, or of the one that `FallbackTheme` names in the part `[Settings]` of `plasmarc`.

Other parts of `plasmarc` are `[ContrastEffect]` with `enabled`, `contrast`, `intensity` and `saturation`, `[BlurBehindEffect]` with `enabled`, and `[Wallpaper]` with the name, ending, width and height of a background picture.

### A frame in nine parts

Most areas are built from nine elements: `topleft`, `top`, `topright`, `left`, `center`, `right`, `bottomleft`, `bottom` and `bottomright`. The corners keep their size. The sides are repeated or stretched, and the centre fills the rest.

Words before the place tell apart several frames in one file.

| Example | Meaning |
|---|---|
| `west-top` | form for a panel at the left edge of the screen |
| `shadow-topright` | shadow |
| `mask-bottom` | shape for blurring |
| `pressed-center` | state of a button |

### Hints

An element whose name holds `hint` isn't drawn. That it is there, or its size, tells the desktop something.

| Element | Effect |
|---|---|
| `hint-stretch-borders` | the sides are stretched, not repeated |
| `hint-tile-center` | the centre is repeated, not stretched |
| `hint-no-border-padding` | the contents may cover the border |
| `hint-apply-color-scheme` | the picture is coloured with the user's colours |
| `hint-compose-over-border` | the centre is drawn as large as the whole, below the border |
| `hint-left-margin` and the like | space between border and contents, if it isn't the width of the border |
| `hint-top-shadow` and the like | size of the shadow |

### Colours of the user

If the SVG has a style element with the name `current-color-scheme`, the desktop replaces its contents by the colours in use. Shapes with a class such as `ColorScheme-Text` then change with them.

## Open questions and notes

- The guide was read. Of the program only the part that finds the folder was looked at.
- Still to find: differences between KDE 4, 5 and 6

## Sources

- Date: [KDE 4.0 released](https://kde.org/announcements/4/4.0/), of 11 January 2008, which calls Plasma the new desktop shell
- [libplasma: theme_p.cpp](https://github.com/KDE/libplasma/blob/143839927ad5b566b616326163f6cc2451e1d5cd/src/plasma/private/theme_p.cpp)
- [Location, structure and definition](https://develop.kde.org/docs/plasma/theme/theme-details/)
- [Theme elements](https://develop.kde.org/docs/plasma/theme/theme-elements/)
- [Background SVG format](https://develop.kde.org/docs/plasma/theme/background-svg/)
- [System and accent colours](https://develop.kde.org/docs/plasma/theme/theme-colors/)
