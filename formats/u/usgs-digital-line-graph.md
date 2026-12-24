---
id: usgs-digital-line-graph
name: "USGS Digital Line Graph"
also_known_as: ["DLG", "DLG-3", "DLG Optional", "DLG Standard"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["dlg", "do", "opt"]
mime_types: []
platforms: []
developers: ["United States Geological Survey"]
first_released: "<=1982"
date_basis: "sourced limit: date in the sample of the [users guide](https://homepages.uc.edu/~nashdb/courses/GIS%20in%20Geology/dlg%20users%20guide.PDF)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# USGS Digital Line Graph

The line maps of the United States Geological Survey: borders, water, roads, railways and more, taken from its printed maps. A file is text in records of fixed length. It holds nodes, areas and lines, and for each line which nodes it joins and which areas lie beside it.

## How to recognise it

- Optional form: 80-byte text records. The first is a free line, for example `USGS-NMD DLG DATA - CHARACTER FORMAT - 09-29-82 VERSION`
- Standard form: 144-byte text records

## Versions and variants

| Form | Record | Coordinates |
|---|---|---|
| Standard | 144 bytes | inside the map sheet, in 0.001 inch |
| Optional | 80 bytes | on the ground, usually UTM in metres |

The survey later moved the same data to [SDTS (Spatial Data Transfer Standard)](../s/sdts-spatial-data-transfer-standard.md).

## What opens it

| Program | What it does |
|---|---|
| [drawmap](https://github.com/cxbrooks/drawmap) | free Unix program, draws the optional form |
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/dlg/dlg.htm) | commercial converter |
| [Cadcorp SIS](https://help.cadcorp.com/en/9.1/sis/Datasets_ADlgDts.html) | commercial program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Digital Line Graphs from 1:24,000-Scale Maps](https://homepages.uc.edu/~nashdb/courses/GIS%20in%20Geology/dlg%20users%20guide.PDF), Data Users Guide 1, US Geological Survey, 1990. Describes both forms byte for byte
- [dlg.c](https://github.com/cxbrooks/drawmap/blob/58d93af47a1a0ddd7e8d1633881f8482573355c2/dlg.c), drawmap's reader of the optional form

## Samples

Appendix G of the users guide prints the start of a file.

## Original software

None recorded yet.

## Related formats

- [SDTS (Spatial Data Transfer Standard)](../s/sdts-spatial-data-transfer-standard.md), its follower
- [TIGER/Line files](../t/tiger-line.md), line maps of the US Census Bureau

## Technical specification

All of it is ASCII text. This section describes the optional form first.

A record is 80 bytes: data in columns 1–72, a running number in 73–80. Older files have no line ends at all. Newer ones have them, and their records may be shorter. Columns are counted from 1.

### Head

| Record | |
|---|---|
| 1 | free text, the name of the maker |
| 2 | name of the map sheet, date and scale: `GLEN ELLEN 1968 24000` |
| 3 | contour intervals, and how well the edges fit the neighbouring sheets |
| 4 | numbers, see below |
| 5–9 | 15 parameters of the map projection |
| 10 | 4 numbers for a change of coordinates, here 1, 0, 0, 0: the coordinates are already those on the ground |
| next 4 | corners of the sheet, in the order SW, NW, NE, SE: name, latitude and longitude, x and y |
| then | one record for each category |

Record 4 has in steps of 6 columns: the level (3), the code of the coordinate system (1 = UTM), the zone and the unit (2 = metres). Columns 25–42 hold the resolution, the size on the ground of 0.001 inch on the map, as a number such as `0.61000000000D+00` with `D` for the exponent. Again in steps of 6 follow the counts of numbers in record 10 (4), of extra records (0), of corners (4) and of categories.

A corner is 2 characters, 4 blanks, two numbers of 12 columns with 6 decimals, 6 blanks and two numbers of 12 columns with 2 decimals.

### Category record

It starts with 20 characters for the name, such as `BOUNDARIES`, `HYDROGRAPHY`, `HYPSOGRAPHY`, `ROADS AND TRAILS`, `RAILROADS`, `PIPE & TRANS LINES`, `PUBLIC LAND SURVEYS`, `MANMADE FEATURES`, `SURVEY CONTROL`, `VEG SURFACE COVER` or `NON-VEG FEATURES`. The rest is:

| Columns | |
|---|---|
| 21–24 | form of the attributes, 0 or blank |
| 25–30, 31–36 | number of nodes: used by the lines, really in the file |
| 41–46, 47–52 | number of areas, the same way |
| 57–62, 63–68 | number of lines, the same way |

Columns 38, 39, 54, 55, 56 and 72 hold a 1 for each kind of list that is present and a 0 otherwise. The usual values are 0, 1, 0, 1, 0, 1.

The records of a category follow: first the nodes, then the areas, then the lines.

### Nodes (N) and areas (A)

| Columns | |
|---|---|
| 1 | `N` or `A` |
| 2–6 | own number |
| 7–18 | x |
| 19–30 | y. For an area this is a point inside it, for looks only |
| 31–36 | not used, 0 or blank |
| 37–42 | count of lines |
| 43–48 | not used, 0 or blank |
| 49–54 | count of attributes |
| 55–60 | count of text characters |
| 61–66 | areas: count of islands |

After it come the numbers of its lines, 12 to a record, 6 columns each.

- At a node, a positive number is a line that starts here, a negative one a line that ends here
- For an area, the lines go clockwise around it, and counter-clockwise around each island in it. Positive: the area is on the right of the line; negative: on its left. A 0 comes before each island

### Lines (L)

| Columns | |
|---|---|
| 1 | `L` |
| 2–6 | own number |
| 7–12 | start node |
| 13–18 | end node |
| 19–24 | area on the left |
| 25–30 | area on the right |
| 43–48 | count of points |
| 49–54 | count of attributes |
| 55–60 | count of text characters |

Then the points, three to a record: x and y in 12 columns each, 2 decimals.

### Attributes

After each node, area or line that has some: pairs of numbers of 6 columns each, 6 pairs to a record. The first number of a pair is the class, the second the exact kind. The users guide lists them for each category.

### Standard form

Records of 144 bytes, marked A to H by their content: A head, B projection and corners, C categories, D nodes, areas and lines, E coordinates, F attributes. G (text) and H (accuracy) weren't used. Coordinates are whole numbers from −32768 to 32767 in thousandths of an inch on the map. Four numbers from the head give the place on the ground:

`X = A1·x + A2·y + A3`
`Y = A1·y − A2·x + A4`

## Open questions and notes

- The users guide and drawmap agree on the order and place of the fields of node, area and line records. The standard form comes from the guide alone
- The guide describes the sheets of 1:24,000. The survey has other guides for 1:100,000 and 1:2,000,000

## Sources

- [Digital Line Graphs from 1:24,000-Scale Maps](https://homepages.uc.edu/~nashdb/courses/GIS%20in%20Geology/dlg%20users%20guide.PDF)
- [dlg.c](https://github.com/cxbrooks/drawmap/blob/58d93af47a1a0ddd7e8d1633881f8482573355c2/dlg.c)
