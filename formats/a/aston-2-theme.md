---
id: aston-2-theme
name: "Aston 2 theme"
also_known_as: ["Aston 2 menu", "Aston 2 panel", "Aston 2 desktop"]
kinds: ["document, catalogue or container", "animation"]
extensions: ["a2theme", "a2menu", "a2panel", "a2desktop"]
mime_types: []
platforms: ["Windows"]
developers: ["Gladiators Software"]
first_released: "<=2010"
date_basis: "sourced limit: the date of version 2.0.3 of the program, 12 August 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Aston 2 theme

A theme for Aston 2, which replaces the desktop, the panels and the start menu of Windows. XML files say how pictures, colours, animations and 3D models are put together on the screen.

## How to recognise it

A ZIP archive with the file `index.xml` in its outermost folder. That file starts with the element `info`.

## Versions and variants

| Ending | Content |
|---|---|
| `.a2theme` | a full theme |
| `.a2menu` | the start menu |
| `.a2panel` | the panels, with the taskbar |
| `.a2desktop` | the desktop with its background and floating parts |

Aston 1 has [themes of another kind](../a/aston-theme.md).

## What opens it

| Program | What it does |
|---|---|
| Aston 2 | uses the theme |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The makers' [manual](http://www.astonshell.com/aston2/skinningtutorial/) describes the archive, the XML files and the way pictures are painted.

## Samples

- [Themes for Aston 2](http://themes.astonshell.com/aston2/page1.html) at the site of the makers, for example [CubeArt](http://themes.astonshell.com/aston2/1/) and [Nano Threat](http://themes.astonshell.com/aston2/64/)
- [Desktops for Aston 2](http://themes.astonshell.com/a2desktop/page1.html), for example [Power Blade](http://themes.astonshell.com/a2desktop/5/)

None of them was opened for this page.

## Original software

Aston 2, a paid program for Windows. Version 2.0.4.1 (August 2012) is on the [download page of the makers](http://www.astonshell.com/downloads.htm).

## Related formats

- [Aston theme](../a/aston-theme.md) is the older kind.

## Technical specification

**`index.xml`**

The element `info` has the attribute `author`. In it stand one or more elements `configuration`, each with a description as text and these attributes:

| Attribute | Meaning |
|---|---|
| `name` | name |
| `preview` | preview picture. 500 × 375 is advised |
| `a2menu`, `a2panel`, `a2desktop` | files with the arrangement of the menu, the panels and the desktop |

**Arrangement**

These files are written by Aston 2 itself. The outer element is `aston_root`. Its attribute `default_folder` names the folder in the archive that holds the skin files and pictures. The parts on the screen stand in the element `work_area`.

**Skin files**

Each part of the screen has its own XML file: `Panel.xml`, `Desktop.xml`, `Start Button.xml`, `User Name.xml`, `Recycle Bin.xml`, `Search.xml`, `Clock.xml`, `Calendar.xml`, `Weather.xml`, `Resmon.xml`, `LangSwitcher.xml`, `Notebook.xml` and `Menu.xml`.

The outer element is `layout`. It holds elements `object` with a `name`. A word in brackets after the name limits the object to one place: `Clock (Right)` is the clock in a panel on the right. If there is none, `Clock (Vertical)` is tried, then `Clock`. The words are `Menu`, `Horizontal`, `Vertical`, `Left`, `Right`, `Top`, `Bottom` and `Float`.

An object holds elements `skin`, one for each of its parts.

**Places**

A place is the sum of two rectangles: `percent_rect`, in percent of the surrounding area, and `pixel_rect`, in pixels. Both have the corners `x`, `y`, `x2`, `y2`. A corner that is left out is 0.

**Painting**

A `skin` holds one or more elements `paint`, painted one after the other.

| Attribute | Meaning |
|---|---|
| `color` | `0x` and eight hexadecimal digits: opacity (`00` transparent, `FF` opaque), red, green, blue |
| `image` | a picture. It comes before `color`. PNG files can have half-transparent pixels |
| `animation` | name of an animation. It comes before `image` |
| `u`, `v`, `u2`, `v2` | part of the picture that is used |
| `align_u`, `align_v` | `tile` (normal) or `stretch`, for the two directions |
| `justify_u`, `justify_v` | where cut-off tiles go: 0 docks the tiles to the left, 50 to the centre and 100 to the right |

**Pictures with borders**

`smart_tiles` in a `paint` cuts a picture in three by three parts. `x="110:20:110"` gives the three widths, `y` the three heights.

Elements `cell` can cut a picture in any number of parts, also one inside the other. `w` and `h` give the size in the picture. The size on the screen follows from `size` (in percent, normally 100), `min`, `max` and `step` (in pixels), and `pos` gives the place in percent. Cells with a lower `order` get their space first.

**Animations**

An element `animation` with a `name` holds:

- elements `render`: the pictures, counted from 0. With `u` and `v` they can be cut from one large picture.
- elements `sequence`: a named order of elements `frame`. `render` gives the number of the picture and `fps` the pictures per second, normally 30. A value of 0.1 shows a picture for ten seconds.
- or an element `indicator`, which uses all pictures to show an amount.

**3D models**

A `paint` with `render="scene3d"` holds elements `obj3d`. Their `model` is a file in the 3DS format, or `*QUAD*` for a built-in rectangle. The elements `material`, `render_option`, `camera`, `transform` and `light` describe how it is shown.

## Open questions and notes

The manual shows the meaning of `order` only by examples: 1 comes before 2, and cells without it come last.

## Sources

- Date: [Aston 2](http://www.astonshell.com/aston2/), at the site of the makers
- [Aston 2 manual, contents](http://www.astonshell.com/aston2/skinningtutorial/)
- [Theme file](http://www.astonshell.com/aston2/skinningtutorial/theme.htm)
- [Skin layout files](http://www.astonshell.com/aston2/skinningtutorial/skin_layout.htm)
- [Object settings](http://www.astonshell.com/aston2/skinningtutorial/object_attributes.htm)
- [Skin painting](http://www.astonshell.com/aston2/skinningtutorial/skin_painting.htm)
- [Smart tiling](http://www.astonshell.com/aston2/skinningtutorial/smart_tiling.htm)
- [Animation](http://www.astonshell.com/aston2/skinningtutorial/animation.htm)
- [3D objects](http://www.astonshell.com/aston2/skinningtutorial/3D_objects.htm)
