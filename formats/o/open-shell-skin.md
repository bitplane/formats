---
id: open-shell-skin
name: "Open-Shell start menu skin"
also_known_as: ["Classic Shell skin", "Classic Start Menu skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["skin", "skin7"]
mime_types: []
platforms: ["Windows"]
developers: ["Ivo Beltchev", "The Open-Shell team"]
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
needs: ["date", "samples"]
---

# Open-Shell start menu skin

The look of the start menu of Classic Shell and its follower Open-Shell. The file is a Windows DLL without a program in it: a text describes the menu, and the pictures lie beside it as resources.

## How to recognise it

A Windows DLL with a resource of the type `SKIN` and the number 1.

## Versions and variants

- `skin` is for the classic styles of the menu with one or two columns.
- `skin7` is for the Windows 7 style.

## What opens it

| Program | What it does |
|---|---|
| [Open-Shell](https://github.com/Open-Shell/Open-Shell-Menu/blob/729c3686d093da88ac70095aff18d09f4f1352cf/Src/StartMenu/StartMenuDLL/SkinManager.cpp) | loads the skins |
| Any editor for Windows resources | shows and changes the pictures and the text |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Open-Shell, [Start Menu Skinning Tutorial](https://github.com/Open-Shell/Open-Shell-Menu/blob/729c3686d093da88ac70095aff18d09f4f1352cf/Src/Localization/English/SkinTutorial.html)

## Samples

None recorded yet.

## Original software

- Classic Shell
- Open-Shell

## Related formats

- [BMP](../b/bmp.md)
- [PNG](../p/png.md)

## Technical specification

**Resources**

| Type | Contents |
|---|---|
| `SKIN` 1 | text that describes the skin |
| `SKIN`, other numbers | variations that change some entries of the first text |
| `BITMAP` | BMP pictures, 24 bits or 32 bits with transparency |
| `IMAGE` | PNG and JPEG pictures |
| icons | small pictures, for instance for the window about the skin |

**Text.** One entry on a line, `name=value`. A picture is given by its number; the program looks among `BITMAP` first, then among `IMAGE`. A plain colour `#RRGGBB` can stand in its place.

| Entry | Meaning |
|---|---|
| `Main_bitmap=1` | picture for the background of the menu |
| `Main_bitmap_mask=2` | a second picture of the same size. Its red says how much of the first extra colour is mixed in, green the second, blue the third |
| `Main_bitmap_tint1=#…`, `tint2`, `tint3` | the extra colours. The first is the colour of the window glass if nothing is given, the second that of the menu |
| `Main_bitmap_slices_X`, `Main_bitmap_slices_Y` | widths and heights of the pieces: corners keep their size, sides stretch one way, the middle both ways |
| `Main_opacity` | `solid`, `region`, `alpha`, `glass`, `fullalpha` or `fullglass`: how the menu lets the desktop through |
| `Main_font="Segoe UI",normal,-10` | font, weight and size |
| `Variation1=2,"text"` | number of another `SKIN` resource and its name for the user |

- Colours are not multiplied by the transparency beforehand.
- In a row of the menu background the fully transparent pixels may only lie at the two ends.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Open-Shell, SkinTutorial.html](https://github.com/Open-Shell/Open-Shell-Menu/blob/729c3686d093da88ac70095aff18d09f4f1352cf/Src/Localization/English/SkinTutorial.html)
- [Open-Shell, SkinManager.cpp](https://github.com/Open-Shell/Open-Shell-Menu/blob/729c3686d093da88ac70095aff18d09f4f1352cf/Src/StartMenu/StartMenuDLL/SkinManager.cpp)
