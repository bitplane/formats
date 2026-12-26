---
id: mapsforge-map
name: "Mapsforge map"
also_known_as: ["mapsforge binary OSM"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["map"]
mime_types: []
platforms: ["Android", "Java"]
developers: ["mapsforge project"]
first_released: "2010"
date_basis: "sourced: [version history in the specification](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/docs/Specification-Binary-Map-File.md), version 1 of 21 November 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "versions"]
---

# Mapsforge map

A map for phones and tablets, mostly made from OpenStreetMap data. It holds points and lines cut into tiles, with their names and kinds. The colours and widths come from a separate style file.

## How to recognise it

The first 20 bytes are `mapsforge binary OSM`.

## Versions and variants

| Version | Date | Change |
|---|---|---|
| 1 | November 2010 | first version |
| 2 | January 2011 | numbers of variable length; coordinates as distances |
| 3 | March 2012 | several blocks for each line, double differences, more fields in the head |
| 4 | November 2015 | names in several languages |
| 5 | December 2017 | tags with a value of their own |

The specification describes the newest version. Both readers below take versions 3 to 5.

## What opens it

| Program | What it does |
|---|---|
| [mapsforge](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/MapFile.java) (Java) | reads and draws; the project of the format, which also has a program to write the files |
| [George Honeywood's viewer](https://github.com/GeorgeHoneywood/final-year-project/blob/d7edf3703fd27b5498842dacddfefe05ceb23391/final-deliverable/src/map/mapsforge/mapsforge.ts) (TypeScript) | reads and draws in a web page |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification: Mapsforge Binary Map File Format](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/docs/Specification-Binary-Map-File.md)
- [MapFile.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/MapFile.java), [ReadBuffer.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/ReadBuffer.java), [MapFileHeader.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/header/MapFileHeader.java), [RequiredFields.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/header/RequiredFields.java) and [MapDataStore.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map/src/main/java/org/mapsforge/map/datastore/MapDataStore.java): the reader of the project
- [mapsforge.ts](https://github.com/GeorgeHoneywood/final-year-project/blob/d7edf3703fd27b5498842dacddfefe05ceb23391/final-deliverable/src/map/mapsforge/mapsforge.ts): a second reader

## Samples

None recorded yet.

## Original software

- [mapsforge](https://github.com/mapsforge/mapsforge)

## Related formats

- [Mapbox Vector Tile](../m/mapbox-vector-tile.md)
- [OpenStreetMap PBF](../o/openstreetmap-pbf.md), the usual source of the data
- [MBTiles](../m/mbtiles.md)

## Technical specification

All fixed numbers have the high byte first. Coordinates are in millionths of a degree.

**Variable numbers.** Seven bits in each byte, the lowest group first. The top bit is set if another byte follows. In a number with a sign, the last byte has only six bits for the value. Its bit 40h is set for a negative number, and the rest is the plain size, not a complement.

**Texts** have their length in bytes as a variable number and then UTF-8.

**Head:**

| Size | Content |
|---|---|
| 20 | `mapsforge binary OSM` |
| 4 | size of the rest of the head, counted from the next byte |
| 4 | version |
| 8 | size of the file |
| 8 | date in milliseconds since 1 January 1970 |
| 4 × 4 | lowest latitude, lowest longitude, highest latitude, highest longitude |
| 2 | size of a tile in pixels, such as 256 |
| text | projection, `Mercator` |
| 1 | flags |
| 2 × 4 | if flag 40h: latitude and longitude to start with |
| 1 | if flag 20h: zoom level to start with |
| text | if flag 10h: languages |
| text | if flag 08h: comment |
| text | if flag 04h: program that made the file |
| 2, then texts | number of tags for points, and the tags |
| 2, then texts | number of tags for lines, and the tags |
| 1 | number of zoom ranges |
| 19 each | zoom ranges |

Flag 80h marks a file for testing, with readable marks between the parts. A tag is a text such as `highway=path`, and its number is its place in the list, from 0.

**Zoom range:** three bytes with the base level, the lowest and the highest level, then 8 bytes with the place in the file and 8 bytes with the size of the part.

**Part for a zoom range.** The map is cut into the usual square tiles of web maps, at the base level. The part starts with an index of 5 bytes for each tile, row by row from the north and from west to east. In a test file, the 16 bytes `+++IndexStart+++` stand before it. The top bit of an entry says that the tile is all water. The other 39 bits are the place of the tile, counted from the start of the part. If the next entry has the same place, the tile is empty. The last tile ends with the part.

**Tile:**

1. In a test file, 32 bytes with `###TileStart`, the numbers of the tile and blanks.
2. For each zoom level of the range, two variable numbers: how many points and how many lines are new on this level. To draw a level, take those of all levels up to it.
3. The distance from here to the first line, as a variable number.
4. The points.
5. The lines.

**Point:**

| Size | Content |
|---|---|
| 32 | only in a test file: `***POIStart`, the number in OpenStreetMap, `***` and blanks |
| 2 variable, with sign | latitude and longitude, from the top left corner of the tile |
| 1 | high four bits: layer plus 5. Low four bits: number of tags |
| variable | number of each tag, then the values of tags that have one |
| 1 | flags: 80h name, 40h house number, 20h height |
| text | name |
| text | house number |
| variable, with sign | height in metres |

**Line or area:**

| Size | Content |
|---|---|
| 32 | only in a test file: `---WayStart`, the number in OpenStreetMap, `---` and blanks |
| variable | size of the rest in bytes |
| 2 | one bit for each of the 4 × 4 smaller tiles two levels deeper: set if the line matters there |
| 1 | layer and number of tags, as for points |
| variable | tags, as for points |
| 1 | flags: 80h name, 40h house number, 20h reference such as a road number, 10h place of the label, 08h number of blocks, 04h double differences |
| texts | name, house number, reference |
| 2 variable, with sign | place of the label, from the first point of the line |
| variable | number of blocks; without the flag there is one |
| | the blocks |

A block starts with the number of its rings. If there is more than one, the first is the outline of an area and the others are holes. Each ring has the number of its points and then the points, latitude first.

The first point counts from the top left corner of the tile. After that:

- With single differences, each pair is the distance from the point before.
- With double differences, each pair is the change of that distance. For the second point, the distance before it counts as 0, so the pair is the plain distance.

**Values of tags** (version 5). A tag in the list may end in `=%` and a letter. Its value then stands in the tile, after the numbers of all tags of this point or line:

| Letter | Value |
|---|---|
| `b` | 1 byte |
| `h` | 2 bytes |
| `i` | 4 bytes. If the name of the tag contains `:colour`, it is shown as a colour |
| `f` | 4 bytes, a floating point number |
| `s` | text |

**Names in several languages** (version 4). The first name is the normal one. Then come others, each after a byte 0Dh, with the language, a byte 08h and the name.

## Open questions and notes

- The specification doesn't list the letters for the values of tags, and it doesn't describe the bytes between names. Both come from the source of the reader.
- The second reader followed the specification, and the source of mapsforge where this wasn't clear. So the two aren't fully independent. Its author sent corrections to the specification.
- That reader takes the place of a label as a full coordinate. The specification and mapsforge add it to the first point.
- The style is an XML file of its own, called a render theme. It isn't described here.
- Many other map formats use the ending `.map`.
- Still to find: versions 1 and 2

## Sources

- [Specification: Mapsforge Binary Map File Format](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/docs/Specification-Binary-Map-File.md)
- [MapFile.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/MapFile.java)
- [ReadBuffer.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/ReadBuffer.java)
- [MapFileHeader.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/header/MapFileHeader.java)
- [RequiredFields.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map-reader/src/main/java/org/mapsforge/map/reader/header/RequiredFields.java)
- [MapDataStore.java](https://github.com/mapsforge/mapsforge/blob/82783122f446edd2c577d3ab4445bd087828cc5a/mapsforge-map/src/main/java/org/mapsforge/map/datastore/MapDataStore.java)
- [mapsforge.ts](https://github.com/GeorgeHoneywood/final-year-project/blob/d7edf3703fd27b5498842dacddfefe05ceb23391/final-deliverable/src/map/mapsforge/mapsforge.ts)
