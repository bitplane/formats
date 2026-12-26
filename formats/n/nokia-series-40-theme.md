---
id: nokia-series-40-theme
name: "Nokia Series 40 theme (NTH)"
also_known_as: ["NTH", "S40 theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["nth"]
mime_types: []
platforms: ["mobile phones"]
developers: ["Nokia"]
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
needs: ["date", "samples", "specification"]
---

# Nokia Series 40 theme (NTH)

The look and sound of the menus of Nokia's simpler phones: wallpaper, menu icons, colours and ring tones. It is a ZIP archive with an XML file that says what each picture is for.

## How to recognise it

A ZIP archive with a file `theme_descriptor.xml`, in newer themes `theme.xml`.

## Versions and variants

- `theme_descriptor.xml` belongs to the versions 1.0, 1.1 and 2.0. The number stands in the attribute `version` of the root element.
- `theme.xml` is version 3.0, with other names for its elements.

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/NTHFile.cpp) (C++) | reads the version, wallpaper, background, screensaver and ring tone of the older kind |
| [nth_import.py](https://github.com/Bloxmine/mocor-builder/blob/82b4621add3cb2acdcdca202fe34cc729667f225/tools/nth_import.py) (Python, mostly AI-written) | reads both kinds and changes them for another phone |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Travel, Science & Technology, [Creation of Nokia themes for S40 phones](https://travelsciencetech.blogspot.com/2012/01/creation-of-nokia-themes-for-s40-phones.html), how to make one with Nokia's program

## Samples

None recorded yet.

## Original software

- Carbide.ui Series 40 Theme Edition

## Related formats

- [Sony Ericsson theme](../s/sony-ericsson-theme.md)
- [Siemens mobile phone theme (SDT)](../s/siemens-mobile-theme.md)
- [Samsung mobile phone theme (THM)](../s/samsung-mobile-theme.md)

## Technical specification

**Older kind, `theme_descriptor.xml`.** The root element is `theme` with `version` and `name`. Below it stand, among others:

| Element | Attributes with file names |
|---|---|
| `wallpaper` | `src` or `main_display_graphics` |
| `background` | `src`, `main_display_graphics` or `main_default_bg`; `idle_status_area_bg` for the line at the top |
| `screensaver` | `src` or `main_display_graphics` |
| `highlight` | `grid`, the mark behind the chosen icon |
| `menu_item` | `item_id` says which entry of the menu; `grid_view_icon`, `animating_grid` and `list_view_icon` name its pictures |
| `ringtone`, `tones` | sounds, for instance `ringtone` and `msg_alert` |

**Newer kind, `theme.xml`.** Pictures stand in elements inside others: `wallpaper` with `image` (attributes `display` and `source`), `grid-menu` with `selected` and `background`, `status-area` with `background`.

- Pictures are PNG, JPEG, GIF or BMP.
- `large_thumbnail` and `small_thumbnail` are small views of the theme.
- Names in the XML don't always agree in capital letters with those in the archive.

## Open questions and notes

- The lists come from two programs that only read a part of the elements. Nokia's own description was not found.
- Still to find: full list of elements

## Sources

- Date: no source
- [retroTheme, NTHFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/NTHFile.cpp)
- [mocor-builder, nth_import.py](https://github.com/Bloxmine/mocor-builder/blob/82b4621add3cb2acdcdca202fe34cc729667f225/tools/nth_import.py)
- [Travel, Science & Technology, Creation of Nokia themes](https://travelsciencetech.blogspot.com/2012/01/creation-of-nokia-themes-for-s40-phones.html)
