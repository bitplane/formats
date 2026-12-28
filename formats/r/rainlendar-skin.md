---
id: rainlendar-skin
name: "Rainlendar 2 Skin"
also_known_as: ["r2skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["r2skin"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Rainlendar"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Rainlendar 2 Skin

A skin for the desktop calendar Rainlendar 2. It is a ZIP archive with a file `skin.xml` and pictures.

## How to recognise it

A ZIP archive with a file `skin.xml`, whose main element is `skin` with a `version` of 1.0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Rainlendar 2 | uses them, packed or as a folder |
| Any ZIP program | unpacks them once the extension is changed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Skinning Tutorial](https://www.rainlendar.net/download/SkinTutorial-English.pdf) by the maker.

## Samples

- [Skins for Rainlendar](https://archive.org/details/customization-museum-wincustomize-rainlendar), saved from WinCustomize by the Customization Museum: more than 400 packed skins with a small picture of each. `wincustomize-rainlendar-1511.zip` holds `ChromophoreLou.r2skin`. Others may be skins of the first Rainlendar

## Original software

- Rainlendar 2, at [the maker's site](https://www.rainlendar.net/)

## Related formats

None known.

## Technical specification

`skin.xml` is UTF-8 text. Inside `skin` there are:

| Element | What it is |
|---|---|
| `info` | version, author, email, home page and comment |
| `elements` | the things to draw with: `font`, `gradient` and pictures. Each has an `id` |
| `window` | a window, with width, height and the parts in it |
| `alarm`, `tooltip` | two windows of a special kind |

Parts of a window are `image`, `text`, `month`, `year`, `calendar`, `eventlist`, `todolist` and `button`. They name an element by its `id` and give a place in pixels, either as `x` and `y` or as two corners.

- Parts are drawn in the order of the file, so a background comes first.
- `threshold`, 0 to 255, says from which level of transparency on a pixel belongs to the window. It is used when the window has hard edges.
- In a `calendar`, `appearance` elements for days, today and events have a `layer` and a `priority`. On each layer only the one with the highest priority is drawn.
- Colours are three numbers for red, green and blue.
- A gradient counts as a picture of 1 × 256 pixels.

## Open questions and notes

- The tutorial builds a skin without picture files, so the element for a picture isn't shown in it.
- Still to find: full list of elements

## Sources

- Date: no source
- [Rainlendar, Skinning Tutorial](https://www.rainlendar.net/download/SkinTutorial-English.pdf)
