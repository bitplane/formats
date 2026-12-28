---
id: aurorae-theme
name: "Aurorae window decoration"
also_known_as: ["Aurorae theme", "Plasma window decoration"]
kinds: ["document, catalogue or container", "vector"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Martin Gräßlin", "KDE"]
first_released: "<=2009"
date_basis: "sourced limit: the oldest year in the source code"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Aurorae window decoration

Window frames for KDE Plasma, drawn as SVG pictures. One picture holds all parts of the frame, each found by the name of its element. A further picture for each button and a text file with colours and distances complete the theme.

## How to recognise it

A folder with the files `decoration.svg` or `decoration.svgz`, `metadata.desktop` and a settings file that has the name of the folder followed by `rc`. The SVG has elements with names such as `decoration-topleft`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Aurorae](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/auroraetheme.cpp) (C++) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Aurorae window decorations](https://develop.kde.org/docs/plasma/aurorae/), the makers' guide
- [auroraetheme.cpp](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/auroraetheme.cpp) and [themeconfig.cpp](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/themeconfig.cpp), the reader
- [Aurorae](https://techbase.kde.org/User:Mgraesslin/Aurorae), an older description by the author

## Samples

- [Plastik](https://github.com/KDE/aurorae/tree/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/themes/plastik), a theme of the kind written in QML, in the source code of the program

## Original software

- KDE Plasma. [Aurorae](https://github.com/KDE/aurorae) is a part of its window manager.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md), the form of the pictures
- [Plasma style](../p/plasma-style.md), the look of the panels and small programs of the same desktop
- [Kvantum theme](../k/kvantum-theme.md), [Metacity theme](../m/metacity-theme.md) and [Xfwm4 theme](../x/xfwm4-theme.md)

## Technical specification

### Folder

The theme lies in `aurorae/themes/<name>/` of a data folder.

| File | Contents |
|---|---|
| `metadata.desktop` | name, author, version and licence |
| `<name>rc` | settings |
| `decoration.svg` or `.svgz` | the frame |
| `close.svg`, `minimize.svg`, `maximize.svg`, `restore.svg`, `alldesktops.svg`, `keepabove.svg`, `keepbelow.svg`, `shade.svg`, `help.svg` | buttons |
| `appmenu.svg` | button for the program menu, from Plasma 6.3 on |

A button without a file isn't shown. Only `appmenu` then has the icon of the window.

### Frame

An element is found by its name: the word `decoration`, the case, and the place.

| Case | Meaning |
|---|---|
| none | window in use |
| `-inactive` | other windows |
| `-opaque`, `-opaque-inactive` | the same on a screen without transparency |
| `-maximized` | window that fills the screen; also with `-inactive`, `-opaque` and `-opaque-inactive` after it |

The places are `left`, `right`, `top`, `bottom`, `topleft`, `topright`, `bottomleft`, `bottomright` and `center`: for example `decoration-inactive-topleft`. For a window that fills the screen only the centre is needed. Elements that begin with `mask` give the shape behind which the screen is blurred, and `innerborder` a line around the contents.

### Buttons

The states are `active`, `inactive`, `hover`, `hover-inactive`, `pressed`, `pressed-inactive`, `deactivated` and `deactivated-inactive`. Each needs only the centre, `active-center`. Only `active` is required.

### Settings

`[General]` has the look of the title and the order of the buttons.

| Key | If missing |
|---|---|
| `TitleAlignment`, `TitleVerticalAlignment` | `Left`, `Center` |
| `ActiveTextColor`, `InactiveTextColor` | 0,0,0,255 |
| `UseTextShadow` | false |
| `Animation` | 0, a time in milliseconds |
| `LeftButtons` | `MS` |
| `RightButtons` | `HIAX` |
| `Shadow` | true |
| `DecorationPosition` | 0 top; 1 left, 2 right, 3 bottom |

A letter stands for each button: `X` close, `I` minimize, `A` maximize and restore, `S` all desktops, `F` above, `B` below, `L` shade, `H` help, `M` window menu, `N` program menu.

`[Layout]` has distances in pixels.

| Key | If missing |
|---|---|
| `BorderLeft`, `BorderRight`, `BorderBottom` | 5 |
| `BorderTop` | 0 |
| `TitleEdgeTop`, `TitleEdgeBottom`, `TitleEdgeLeft`, `TitleEdgeRight` | 5; the same names with `Maximized` have 0 |
| `TitleBorderLeft`, `TitleBorderRight` | 5 |
| `TitleHeight` | 20 |
| `ButtonWidth`, `ButtonHeight` | 20; one kind of button can have its own width, such as `ButtonWidthClose` |
| `ButtonSpacing` | 5 |
| `ExplicitButtonSpacer` | 10 |
| `ButtonMarginTop` | 0 |
| `PaddingTop`, `PaddingBottom`, `PaddingLeft`, `PaddingRight` | 0 |

`Padding` is the space around the frame in which the picture has its shadow.

## Open questions and notes

- The guide writes `DecorationPositon` once in its list and `DecorationPosition` further down. The source reads `DecorationPosition`.
- The guide says that the shadow of the text is white if its colour isn't set. The source seen here puts in the normal text colour, black.
- Decorations of a second kind are written as programs in QML. They are not described here.
- Still to find: the kind with program code in QML

## Sources

- Date: the head of [auroraetheme.cpp](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/auroraetheme.cpp), which names Martin Gräßlin and the years 2009, 2010 and 2012
- [Aurorae](https://techbase.kde.org/User:Mgraesslin/Aurorae), the author's own page
- [Aurorae: themeconfig.h](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/themeconfig.h)
- [Aurorae window decorations](https://develop.kde.org/docs/plasma/aurorae/)
- [auroraetheme.cpp](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/auroraetheme.cpp)
- [themeconfig.cpp](https://github.com/KDE/aurorae/blob/5d77b2e3d38840ffdfaed6be0b9c07d4d025927d/v1/lib/themeconfig.cpp)
