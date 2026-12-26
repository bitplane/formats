---
id: openlp-theme
name: "OpenLP theme"
also_known_as: []
kinds: ["document, catalogue or container", "raster"]
extensions: ["otz"]
mime_types: []
platforms: ["Windows", "Linux", "Macintosh"]
developers: ["The OpenLP team"]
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

# OpenLP theme

The look of the slides in OpenLP, an open program that shows song texts in churches: background, fonts, colours and how one slide follows the next. It is a ZIP archive with one folder.

## How to recognise it

A ZIP archive with a folder named after the theme and in it a `.json` file of the same name. Older themes have an `.xml` file there.

## Versions and variants

- Now the description is JSON.
- Up to version 2.4 it was XML. The program still reads that, from version 2.0 of the theme on, and turns it into JSON.

## What opens it

| Program | What it does |
|---|---|
| [OpenLP](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/ui/thememanager.py) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- OpenLP, [a theme with all its entries](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/lib/json/theme.json) and [the code that reads it](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/lib/theme.py)

## Samples

None recorded yet.

## Original software

- OpenLP

## Related formats

None known.

## Technical specification

The program writes the entries flat, with `_` between the levels, for instance `font_main_color`. It also reads them in levels.

| Part | Entries |
|---|---|
| `theme_name` | name, also of the folder |
| `background` | `type` is `solid`, `gradient`, `image`, `transparent`, `video` or `stream`; `color`; `start_color`, `end_color` and `direction` for a gradient; `filename` of the picture or film; `border_color` |
| `font_main`, `font_footer` | `name`, `size`, `color`, `bold`, `italics`, `line_adjustment`, `letter_adjustment`, outline and shadow with colour and size, and the place `x`, `y`, `width`, `height` |
| `display` | `horizontal_align` (0 left, 1 right, 2 centre, 3 both edges), `vertical_align` (0 top, 1 middle, 2 bottom), and the entries for the change between slides |

- Colours are written `#RRGGBB`.
- The change between slides has a speed (0 normal, 1 fast, 2 slow) and a direction (0 horizontal, 1 vertical).
- The background picture lies in the same folder as any ordinary picture file. Files outside the folder are ignored when a theme is loaded, the preview is made anew.

## Open questions and notes

- All sources come from the program itself.

## Sources

- Date: no source
- [OpenLP, thememanager.py](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/ui/thememanager.py)
- [OpenLP, theme.py](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/lib/theme.py)
- [OpenLP, theme.json](https://gitlab.com/openlp/openlp/-/blob/19743f9cf5e59163599323156ade193b5640eabd/openlp/core/lib/json/theme.json)
