---
id: swiss-map-overlay
name: "Swiss Map overlay"
also_known_as: ["XOL"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["xol"]
mime_types: []
platforms: ["Windows"]
developers: ["swisstopo"]
first_released: "<=2007"
date_basis: "sourced limit: the year of GPSBabel's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "documentation", "second reader"]
---

# Swiss Map overlay

Points, tracks and other drawings that a user lays over the digital maps of Switzerland in Swiss Map, a program by the Swiss mapping office swisstopo.

## How to recognise it

An XML file with `<overlays>` as the outermost element and, inside it, `<overlay version="1.0">`.

## Versions and variants

Older editions of Swiss Map saved overlays as `.SMB`. Newer editions import those and turn them into `.xol`.

## What opens it

| Program | What it does |
|---|---|
| [GPSBabel](https://github.com/GPSBabel/gpsbabel/tree/4094841f37d5013fa1b972d678857861a8f01a1d) | read and wrote way points and tracks of version 1.0, until the format was taken out in June 2022 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xol.cc](https://github.com/GPSBabel/gpsbabel/blob/4094841f37d5013fa1b972d678857861a8f01a1d/xol.cc), GPSBabel's reader and writer by Olaf Klein (2007)
- [xol.xml](https://github.com/GPSBabel/gpsbabel/blob/4094841f37d5013fa1b972d678857861a8f01a1d/xmldoc/formats/xol.xml), GPSBabel's short text about the format
- [Swiss Map and GPS](http://www.gps-touren.ch/04_technik/tech-003-d.php), in German, about the use of the overlays

## Samples

- [xol-sample.xol](https://github.com/GPSBabel/gpsbabel/blob/4094841f37d5013fa1b972d678857861a8f01a1d/reference/xol-sample.xol), the test file of GPSBabel

## Original software

Swiss Map by swisstopo.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) and [SICAD SQD](../s/sicad-sqd.md), other vector files from map makers

## Technical specification

XML, described here from GPSBabel's code and its test file. An overlay has a centre and a list of shapes:

| Element | Attributes | Meaning |
|---|---|---|
| `overlay` | `version` | GPSBabel takes only `1.0` |
| `center` | `x`, `y` | middle of the overlay |
| `shapes` | | holds the `shape` elements |
| `shape type="waypoint"` | `name`, `comment`, `icon`, `alt`, `timestamp` | a point with a symbol |
| `shape type="polyline"` | `lineSize`, `lineColor`, `lineStyle` | a line, such as a track |
| `points` | | holds one `point` for a way point |
| `point` | `x`, `y` | a position |
| `waypoints` | | inside a polyline: one `shape type="waypoint"` for each corner |

The test file has a line with `lineSize="3"`, `lineColor="#e60000"` and `lineStyle="solid"`.

Positions are whole metres in the Swiss National Grid (CH-1903): `x` is the value to the east, for example 670867, and `y` the value to the north, for example 212782.

## Open questions and notes

- GPSBabel skips every other kind of shape, so the list of kinds here is not complete.
- `.SMB` was not looked into.

## Sources

- [xol.cc](https://github.com/GPSBabel/gpsbabel/blob/4094841f37d5013fa1b972d678857861a8f01a1d/xol.cc)
- [xol.xml](https://github.com/GPSBabel/gpsbabel/blob/4094841f37d5013fa1b972d678857861a8f01a1d/xmldoc/formats/xol.xml)
- [Swiss Map and GPS](http://www.gps-touren.ch/04_technik/tech-003-d.php)
