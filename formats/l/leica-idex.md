---
id: leica-idex
name: "Leica IDEX"
also_known_as: ["IDEX", "Independent Data Exchange Format"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["idx"]
mime_types: []
platforms: []
developers: ["Leica"]
first_released: "<=2017"
date_basis: "sourced limit: an open source reader of 2017"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation", "samples"]
---

# Leica IDEX

IDEX is a text format of Leica's surveying instruments. It carries measured points, lines and areas together with the raw angles and distances they were computed from.

## How to recognise it

- Text in sections such as `HEADER` and `END HEADER`, `DATABASE`, `THEODOLITE`. Lines end with a semicolon.

## Versions and variants

- None are named.

## What opens it

| Program | What it does |
|---|---|
| [GeoEasy](https://github.com/zsiki/GeoEasy) | reads points and measurements |
| [FME](https://safe.com/) | read and wrote it with Leica's own libraries (commercial; described in the help of 2019) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [idex.tcl](https://github.com/zsiki/GeoEasy/blob/1180ab78526eba71229fbe79ab66ea5c7ae125cb/src/idex.tcl), GeoEasy's reader.
- [totalstations.py](https://github.com/zsiki/ls/blob/6c33a6dc090775006f02bd001c48ad8d79354221/totalstations.py), class `Idex`, a second reader by the same author.
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/idex/idex.htm).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LandXML](../l/landxml.md), which carries the same kind of data.

## Technical specification

Lines are trimmed of blanks and a semicolon at the end. A section starts with its name alone and ends with `END` and the name; sections can be nested. Strings are in double quotation marks.

| Section | Contents |
|---|---|
| `HEADER` | `PROJECT` with the operator and the date and time of creation, and `UNITS` |
| `UNITS` | `ANGULAR` (the readers know `DMS`, degrees, minutes and seconds) and `LINEAR` (`METRE`) |
| `DATABASE` | `POINTS`, then `THEMINFO` with codes and attributes, and `ANNOTATIONS`; lines and polygons are here too, says FME |
| `CODES`, `ATTRIBUTES` | the codes and their attributes |
| `METEO` | not read by the two readers |
| `THEODOLITE` | `INSTRUMENTS` with name and number, and one `SETUP` for each place where the instrument stood |
| `SETUP` | `STN_ID` with the name of the station, `INST_HT` with the height of the instrument, and `SLOPE` with the measurements |

Fields within a line are separated by commas.

| Field | Line in `POINTS` | Line in `SLOPE` |
|---|---|---|
| 1 | number | number |
| 2 | name of the point | name of the target |
| 3 | easting | not used by the readers |
| 4 | northing | horizontal angle |
| 5 | height | vertical angle |
| 6 | code | slope distance |
| 7 | | height of the target |

Easting and northing or the height may be empty.

## Open questions and notes

- Both open readers are by one person, and they skip the lines and areas; FME's page doesn't show the syntax. How lines and polygons are written is therefore not known.

## Sources

- [idex.tcl](https://github.com/zsiki/GeoEasy/blob/1180ab78526eba71229fbe79ab66ea5c7ae125cb/src/idex.tcl)
- [totalstations.py](https://github.com/zsiki/ls/blob/6c33a6dc090775006f02bd001c48ad8d79354221/totalstations.py)
- [FME's page on the format](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/idex/idex.htm)
