---
id: sonique-skin
name: "Sonique Skin"
also_known_as: ["Sonique Graphics File", "SGF", "Data Archive Format", "DAF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["sgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Mediascience", "Lycos"]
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
needs: ["reverse engineering"]
---

# Sonique Skin

A skin for the music player Sonique. One file holds the settings, the JPEG pictures for the shapes the player can take, and the outlines of its parts.

## How to recognise it

The first 8 bytes are `44 41 46 00 4C 49 53 54`, that is `DAF`, a zero byte and `LIST`. This comes from TrID, which looked at 31 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Sonique (Windows, closed) | uses them |
| Konvertor (Windows, closed) | reads it, by [its own list](https://www.logipole.com/formats-g-en.htm) |
| Sonique Skinmaker X | makes them and can load finished ones. Its help was read, not the program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [How to Make Skins](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/How%20to%20Make%20Skins.txt) and the other texts of the skin pack describe the parts that go in.
- [The help of Skinmaker X](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx02.htm) says what is in the finished file.

## Samples

- [`phantom.sgf`](https://github.com/SegenTra/Sonique-Skin-Makers/tree/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/example%20skin), the example of the skin pack, together with the pictures, outlines and `phantom.ini` it was made from
- [Customize.org archive](https://archive.org/details/customizeorgarchivestuff) → `sonique.zip`: 65 packed skins. The uploader warns of malware in the programs of this item
- [Turtlesoup II: Razor](https://archive.org/details/turtlesoupII-razor): one skin in a ZIP archive

## Original software

The player:

- [Level, April 1999](https://archive.org/details/LEVEL0499R) → `Shareware/Sonique/soniq90d.exe`: Sonique 0.90d
- [Sonique 1.9](https://archive.org/details/Sonique_4PqR8S)
- [Sonique 1.96](https://archive.org/details/tucows_193562_Sonique) (2002)
- [Sonique 2 beta](https://archive.org/details/s2beta_103_install_202606) (2004), by Lycos

[Programs that make skins](https://github.com/SegenTra/Sonique-Skin-Makers/tree/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers): `skinpack/SkinMaker.exe` and `Skinmaker X v.51/ssx.exe`.

None of them was opened for this page.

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

- [TrID definition: Sonique skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/skin-sgf.trid.xml)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which calls it "Sonique 1 Skin"
- [How to Make Skins](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/How%20to%20Make%20Skins.txt)
- [misc.txt](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/misc.txt)
- [pathdesc.txt](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/Data/pathdesc.txt)
- [template.ini](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/skinpack/Data/template.ini)
- [Skinmaker X help, part 2](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx02.htm)
- [Skinmaker X help, part 3](https://github.com/SegenTra/Sonique-Skin-Makers/blob/0442083f93ac5eb736b8ac4ea64fb87c51726448/Sonique%20Skin%20Makers/Skinmaker%20X%20v.51/help/ssx03.htm)
