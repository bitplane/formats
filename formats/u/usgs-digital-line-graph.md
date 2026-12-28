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
needs: []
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
- [DLG_FORMAT.RNO](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/DLG_FORMAT.RNO), Laser-Scan's description of the files its program I2DLG writes, in the standard form
- [IFF_HEADER.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DLG/SRC/IFF_HEADER.F), [IFF_NODES.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DLG/SRC/IFF_NODES.F) and [IFF_LINES.F](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2DLG/SRC/IFF_LINES.F), its source

## Samples

Appendixes F and G of the users guide print the start of a file in each form.
- [`florida.dlg`](https://github.com/avs/express-community/blob/c699a68330d3b678b7e6bcea823e0891b874049c/xp_comm_proj/dlgtools/data/florida.dlg) (222,400 bytes): Florida at 1:2,000,000, in the free tools for AVS/Express

## Original software

- dlgv32, the free viewer of the Geological Survey for its maps, Windows: [version 5.10](https://oe.oregonexplorer.info/craterlake/products/viewer/dlgv32_v510.exe) and [version 4.44](https://oe.oregonexplorer.info/craterlake/products/viewer/dlgv32_v444.exe), from the [Crater Lake pages of Oregon Explorer](https://oe.oregonexplorer.info/craterlake/dlgv32.html). It shows the optional form and the later SDTS form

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

Records of 144 bytes, filled up with blanks. The guide calls them A to H by their content, but the letters aren't in the file: a reader goes by the order and the counts. Whole numbers take 6 columns, unless the table says otherwise. Real numbers take 24 columns with 15 decimals and `D` for the exponent. On tape, the records stand in blocks of up to 5760 bytes.

**Head**

| Record | Columns | |
|---|---|---|
| A.1 | 1–40 | name of the map sheet |
| | 42–51, 52 | date of the map, and a letter for the kind of its last revision (P, I or L) |
| | 53–60 | scale, such as 24000 |
| | 64–66 | number of the sheet, for use inside the survey |
| | 114–122 | largest contour intervals: land in 4 columns, a comma, sea floor in 4 columns. The last digit of each is the unit, 1 for feet and 2 for metres |
| | 124–132 | smallest contour intervals, the same way |
| | 133–136 | flags |
| | 137–144 | two characters each for the west, north, east and south edge: does it fit the next sheet, and why not |
| A.2 | 1–18 | level (3), coordinate system (1 = UTM), zone |
| | 19–138 | map projection, parameters 1–5 |
| A.3 | 1–144 | parameters 6–11 |
| A.4 | 1–96 | parameters 12–15 |
| | 97–102 | unit on the ground, 2 = metres |
| | 103–126 | size on the ground of 0.001 inch on the map |
| | 127–138 | accuracy (0 = not known), number of corners (4) |
| A.5, A.6 | 1–144, 1–48 | longitude and latitude in degrees of the corners SW, NW, NE, SE |
| B.1 | 1–96 | the four numbers A1 to A4 |
| | 97–102 | number of corners (4) |
| B.2 | 1–56 | the corners again: 2 letters, x and y in file coordinates |
| C.1 | 1–6 | number of categories |
| C.2 on | 1–56, 57–112 | two categories to a record: name in 20 columns, then for nodes, areas and lines the highest number allowed and the number in the file |

Coordinates are whole numbers from −32768 to 32767 in thousandths of an inch on the map. The four numbers of record B.1 give the place on the ground:

`X = A1·x + A2·y + A3`
`Y = A1·y − A2·x + A4`

**Data.** For each category come all nodes, then all areas, then all lines.

| Columns | Node or area | Line |
|---|---|---|
| 1–2 | `N` or `A`, and a blank | `L` and a blank |
| 3–8 | own number | own number |
| 9–14 | x | start node |
| 15–20 | y | end node |
| 21–26 | count of attributes | area on the left |
| 27–32 | count of text pairs, 0 | area on the right |
| 33–38 | | count of points, 2 to 3000 |
| 39–44 | | count of attributes |
| 45–50 | | count of text pairs, 0 |

After a line come its points, x and y, 12 pairs to a record. Then, for nodes, areas and lines alike, the attributes, also 12 pairs to a record. Only the lines tell how things hang together: nodes and areas have no list of lines here.

Laser-Scan's program I2DLG writes the outside of the sheet as area 1, with the one attribute 0, 0. It writes a point as a line with two equal points and the same node at both ends.

## Open questions and notes

- The users guide and drawmap agree on the order and place of the fields of node, area and line records. For the standard form, the guide and the source of Laser-Scan's writer I2DLG agree. That writer was made after an earlier edition of the same guide, so it isn't independent
- The guide describes the sheets of 1:24,000. The survey has other guides for 1:100,000 and 1:2,000,000

## Sources

- [Digital Line Graphs from 1:24,000-Scale Maps](https://homepages.uc.edu/~nashdb/courses/GIS%20in%20Geology/dlg%20users%20guide.PDF)
- [dlg.c](https://github.com/cxbrooks/drawmap/blob/58d93af47a1a0ddd7e8d1633881f8482573355c2/dlg.c)
- [Laser-Scan's LAMPS programs](https://github.com/1SpatialGroupLtd/VMSLAMPS/tree/d5584c9e082eac7c45e2629aea2cc191ea32c97a)
