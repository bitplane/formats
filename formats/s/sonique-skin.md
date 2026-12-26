---
id: sonique-skin
name: "Sonique Skin"
also_known_as: ["Sonique Graphics File", "SGF", "Data Archive Format", "DAF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["sgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Mediascience"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the skin maker"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# Sonique Skin

A skin for the music player Sonique. One file holds the settings, the JPEG pictures for the shapes the player can take, and the outlines of its parts.

## How to recognise it

No description of the bytes was found.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Sonique | uses them |
| Sonique Skinmaker X | makes them and can load finished ones. Its help was read, not the program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [How to Make Skins](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/How%20to%20Make%20Skins.txt) and the other texts of the skin pack describe the parts that go in.
- [The help of Skinmaker X](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx02.htm) says what is in the finished file.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The help calls the file an archive much like a ZIP file. It doesn't say how it is built. These parts are in it:

| Part | What it is |
|---|---|
| `skin.ini` | text with colours, positions and numbers |
| JPEG pictures | one for each state of the player, three with the steps of the knobs, one with small parts such as lit buttons |
| Region files | the outlines of the windows and buttons |

- A region is made from a BMP picture with 16 colours, by filling an area or by picking one colour.
- `[sonique colors]` in `skin.ini` gives colours as 6 or 8 hexadecimal digits. Black with 0 in front counts as transparent.
- `[skin]` has a `version`: 100, or 105 for the additions of Sonique 1.05.
- Skinmaker names the parts like files in folders, for example `/jpeg/navigator`, `/jpeg/misc`, `/jpeg/volumeknob` and `/rgn/nav/play`. The small picture for the list of skins is `/jpeg/skinthumb`.
- `[misc locations]` gives the top left corner of each part, as `NAME_x` and `NAME_y`.
- `[misc values]` gives counts, such as 37 pictures for the volume knob and 13 for the shuttle.

## Open questions and notes

- The help names Data Archive Format, DAF, as another name of the format.

## Sources

- [How to Make Skins](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/How%20to%20Make%20Skins.txt)
- [misc.txt](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/misc.txt)
- [pathdesc.txt](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/Data/pathdesc.txt)
- [template.ini](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/Data/template.ini)
- [Skinmaker X help, part 2](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx02.htm)
- [Skinmaker X help, part 3](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx03.htm)
