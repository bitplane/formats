---
id: krita-palette
name: "Krita palette"
also_known_as: ["KPL"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["kpl"]
mime_types: ["application/x-krita-palette"]
platforms: ["Linux", "Windows", "macOS"]
developers: ["KDE"]
first_released: "2018"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Krita palette

The palette of the paint program Krita. It keeps groups, places in a grid, names and the exact colour space of each colour.

## How to recognise it

A ZIP file. Its entry `mimetype` holds `application/x-krita-palette`, in older files `krita/x-colorset`. There is an entry `colorset.xml`.

## Versions and variants

- **Krita 4.0**: the first version with this form. Before it Krita had only the [GIMP palette](../g/gimp-palette.md).
- **Version 1.0 of the file** has wrong Lab values, see below.

## What opens it

| Program | What it does |
|---|---|
| [Krita](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) (C++) | reads and writes |
| [GIMP](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/app/core/gimppalette-load.c) (C) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KoColorSet.cpp](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp) of Krita
- [The Krita Palette format KPL](https://docs.krita.org/en/untranslatable_pages/kpl_defintion.html), the makers' description

## Samples

None recorded yet.

## Original software

[Krita](https://krita.org/), free.

## Related formats

- [Krita](../k/krita.md), the program's picture format
- [GIMP palette](../g/gimp-palette.md), the simpler form that Krita also writes
- [SwatchBooker palette](../s/swatchbooker-palette.md), another palette in a ZIP file

## Technical specification

### Entries

| Entry | Content |
|---|---|
| `mimetype` | the kind of file |
| `colorset.xml` | the palette |
| `profiles.xml` | list of the colour profiles: an element `Profile` for each, with `filename`, `name`, `colorModelId` and `colorDepthId` |
| others | the colour profiles (ICC) |

### colorset.xml

| Element | Attributes |
|---|---|
| `ColorSet` | `version`, `name`, `comment`, `columns`, `rows`, `readonly` |
| `Group` | `name`, `rows` |
| `ColorSetEntry` | `name`, `id`, `spot`, `bitdepth` |
| `Position` in an entry | `row`, `column` |

Entries lie either directly in `ColorSet` or in a `Group`. Each entry also holds an element for the colour itself. Its attribute `space` names the profile.

| Element | Attributes |
|---|---|
| `RGB`, `sRGB` | `r`, `g`, `b` |
| `CMYK` | `c`, `m`, `y`, `k` |
| `Gray` | `g` |
| `Lab` | `L`, `a`, `b` |
| `XYZ` | `x`, `y`, `z` |
| `YCbCr` | `Y`, `Cb`, `Cr` |

GIMP reads these names without regard to capital letters.

Lab has L from 0 to 100 and a, b from -128 to 127. Files of version 1.0 wrongly had all three from 0 to 1, with 0.5 as the middle of a and b. Krita changes them when it loads such a file.

## Open questions and notes

- The makers' description writes the outer element `Colorset`. It says that the colour elements are those of Create Swatch, an older form of several free programs, and that Krita reads `YCrCb` only in theory. The table of their attributes comes from GIMP's reader.
- The palettes in Krita's own source code are GIMP palettes. No single `.kpl` file was found.

## Sources

- Date: [Krita 4.0 release notes](https://krita.org/en/posts/2018/krita-4-0-release-notes/), of 2018
- [The Krita Palette format KPL](https://docs.krita.org/en/untranslatable_pages/kpl_defintion.html)
- [KoColorSet.cpp](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/libs/pigment/resources/KoColorSet.cpp)
