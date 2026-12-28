---
id: altdesk-skin
name: "AltDesk skin"
also_known_as: ["ASZ"]
kinds: ["document, catalogue or container"]
extensions: ["asz", "ini"]
mime_types: []
platforms: ["Windows"]
developers: ["Gladiators Software"]
first_released: "<=2004"
date_basis: "sourced limit: the disc of a magazine from June 2004 with the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# AltDesk skin

A skin for AltDesk, a program that gives Windows several desktops. It paints a grid of cells, one for each desktop, with the icons of the running programs in them.

## How to recognise it

A ZIP archive with the ending `.asz`. It holds an INI file with the section `[AltDesk Skin]`.

## Versions and variants

- **Classical**: all pictures lie in two BMP files.
- **Modern**: one file for each picture, also PNG with half-transparent pixels, and more layers.

Before version 1.6 the program had no `.asz` files. The skin was then a folder below `skins`.

## What opens it

| Program | What it does |
|---|---|
| AltDesk | uses the skin |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The [help of AltDesk 1.8](http://www.astonshell.com/altdesk/doc.htm) explains both kinds with an example each. The copy on the site breaks off in the middle of the modern kind.

## Samples

- [Skins for AltDesk](http://themes.astonshell.com/skins/page1.html) at the site of the makers, for example [Multiplane](http://themes.astonshell.com/skins/1/) and [Cerevisiae](http://themes.astonshell.com/skins/64/)

None of them was opened for this page.

## Original software

AltDesk, for Windows. Version 1.9.1 (April 2010) and a portable 1.8 (August 2007) are on the [download page of the makers](http://www.astonshell.com/downloads.htm). The help describes version 1.8.

## Related formats

- [Aston theme](../a/aston-theme.md), by the same makers, can hold such a skin.

## Technical specification

**Classical kind**

Three files: an INI file, a picture with the cells and one with the buttons. The INI file names the pictures. Places are in pixels from the top left corner of the picture.

| Key | Meaning |
|---|---|
| `NAME` | name of the skin |
| `TransparentColor` | red, green, blue. 255, 0, 255 is advised |
| `Main` | picture with the cells |
| `CellSize` | width and height of a cell |
| `ClientRect` | left, top, right and bottom edge of the part that shows icons |
| `ActiveCell`, `InactiveCell` | place of the cell for the desktop in use, and for the others |
| `ActiveBorder`, `InactiveBorder` | place of the layer that is painted over the icons |
| `CellDistance` | space between cells, across and down |
| `Buttons` | picture with the buttons |
| `BtnSize` | width and height of a button |
| `BtnDistance` | space between buttons |
| `BtnOffset` | place of the buttons, seen from the cell |
| `Button1Normal`, `Button1Selected`, `Button1Pressed` | places of the three states of the first button (minimise) |
| `Button2Normal`, `Button2Selected`, `Button2Pressed` | the same for the second button (settings) |
| `BtnPos` | wanted sides for the buttons, up to eight numbers |

The sides are counted: 1 top left, 2 top right, 3 left top, 4 left bottom, 5 bottom left, 6 bottom right, 7 right top, 8 right bottom.

The section `[Description]` holds free text that the program shows.

**Modern kind**

From the top down the layers are: foreground, flanks (borders around the grid), glass, icons, cell and background. The foreground and the background appear once for the whole grid. All but the cell can be left out, though the help advises to have the glass too.

| Key | Meaning |
|---|---|
| `ActiveBackground`, `InActiveBackground` | pictures of the background |
| `BackgroundAlign` | corner it is attached to: 0 top left, 1 top right, 2 bottom left, 3 bottom right |
| `BackgroundOffset` | shift, across and down |
| `ActiveCell`, `InActiveCell` | pictures of a cell |
| `ActiveGlass`, `InActiveGlass` | pictures over the icons |
| `LeftFlank`, `RightFlank`, `TopFlank`, `BottomFlank` | borders, each with a shift in a key that ends in `Offset` |
| `ActiveForeground`, `InActiveForeground` | pictures of the foreground, with `ForegroundAlign` and `ForegroundOffset` |
| `BtnBacks` | picture with eight backgrounds for the buttons, in the order of the sides above |
| `BtnBacksOffset` | shift of these backgrounds |
| `OptButton` | picture of the settings button |

`ClientRect` counts from the corner of the cell's picture. The skin can have further sections for grids of one row or one column. Without them the main section is used for all.

## Open questions and notes

- The names of the sections for one row and one column, and the keys after `OptButton`, are missing because the page on the site is cut off.
- The help says that a skin has to have the foreground only once, but also that it "affects a single cell".
- Still to find: rest of the keys of the modern kind

## Sources

- Date: [Chip CD 06/2004](https://archive.org/details/chip-cd-2004-06)
- [AltDesk 1.8 help](http://www.astonshell.com/altdesk/doc.htm)
