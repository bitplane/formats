---
id: wasp-map
name: "WAsP map file"
also_known_as: ["Wind Atlas Analysis and Application Program map"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["map"]
mime_types: []
platforms: ["Windows"]
developers: ["Technical University of Denmark (DTU)"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# WAsP map file

The map format of WAsP, a Danish program that estimates the wind at a place for wind turbines. The map has only lines: height lines, and lines where the roughness of the ground changes, for example from field to forest.

## How to recognise it

A text file. The first line is a name and often starts with `+`. The next two lines have four numbers each and the fourth line has two numbers. After that there are lines with two, three or four numbers, each followed by pairs of coordinates.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| text | described below | SAGA source, GDAL source |
| binary | the makers' list of map types names a binary kind; no description was found | WAsP website |

## What opens it

| Program | What it does |
|---|---|
| SAGA GIS | reads and writes the text form |
| GDAL | reads and writes the text form |
| WAsP Map Editor | the program made for these files (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SAGA wasp_map.cpp](https://github.com/saga-gis/saga-gis/blob/24b7957d0edf0689ac531b5ce6752a7a2c6acb41/saga-gis/src/tools/io/io_shapes/wasp_map.cpp): reader and writer; the comments give the meaning of every line
- [GDAL ogrwasplayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/wasp/ogrwasplayer.cpp): a second reader and writer
- [GDAL WAsP page](https://gdal.org/en/stable/drivers/vector/wasp.html): options for writing
- [WAsP, "List of Digital Map Types relevant to WAsP"](https://wasp.dtu.dk/support/frequently-asked-questions/maps-faq/maptypeslist): says that there is a text and a binary form, and which other formats the editor opens

## Samples

None recorded yet.

## Original software

- [WAsP suite and WAsP Map Editor](https://wasp.dtu.dk/download): the maker's page: WAsP 12.10.112, and the Map Editor 12.4.30.111, which is free

## Related formats

None known.

## Technical specification

Text, numbers separated by spaces.

| Line | Content |
|---|---|
| 1 | a name for the map |
| 2 | fixed point 1: X and Y in the user's units, then X and Y in metres |
| 3 | fixed point 2, in the same way |
| 4 | factor and offset for heights |
| 5 and on | the map lines |

The two fixed points turn the user's coordinates into metres. If nothing has to change, they are `0 0 0 0` and `1 1 1 1`.

Each map line starts with a line of two to four numbers. The last number is always the number of points:

| Numbers | Meaning |
|---|---|
| Z n | a height line at height Z |
| left right n | a roughness line: roughness length of the ground to the left and to the right of the line, in the direction of drawing |
| left right Z n | both at once |

Then n pairs of X and Y follow. There can be several pairs in one text line.

## Open questions and notes

- The sources disagree on the height formula. The comment in SAGA says factor x (height + offset), and its reader calculates offset + factor x height. With the usual values 1 and 0 both give the same.
- GDAL's page says that the driver writes the files. Its source has a reader too.

## Sources

- Date: no source
- [SAGA wasp_map.cpp](https://github.com/saga-gis/saga-gis/blob/24b7957d0edf0689ac531b5ce6752a7a2c6acb41/saga-gis/src/tools/io/io_shapes/wasp_map.cpp)
- [GDAL ogrwasplayer.cpp](https://github.com/OSGeo/gdal/blob/9c267dcc9d8293c99c85e59823c257bff0ef6986/ogr/ogrsf_frmts/wasp/ogrwasplayer.cpp)
- [GDAL WAsP page](https://gdal.org/en/stable/drivers/vector/wasp.html)
- [WAsP, "List of Digital Map Types relevant to WAsP"](https://wasp.dtu.dk/support/frequently-asked-questions/maps-faq/maptypeslist)
