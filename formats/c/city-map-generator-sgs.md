---
id: city-map-generator-sgs
name: "Roleplaying City Map Generator city"
also_known_as: []
kinds: ["vector"]
extensions: ["sgs"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2009"
date_basis: "sourced limit: a post about the program of 27 February 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "second reader"]
---

# Roleplaying City Map Generator city

Plan of an invented town, made by the program Roleplaying City Map Generator. It is plain text: roads, rivers, houses, squares, parks, town walls and trees, each as a list of numbers.

## How to recognise it

No signature. The first line is a version number such as `5.40`, the second a number like `0.9`, the third the name of the town.

## Versions and variants

Only version 5.4 of the program is described.

## What opens it

| Program | What it does |
|---|---|
| [city2shape](https://github.com/belug23/city2shape/blob/e7084b6121a5f1bf62ef789ef1305f48ad59fc78/city_converter.py), Python, with source | turns the files of version 5.4 into Shapefiles |

The description mentions an importer inside NBOS Fractal Mapper.

## Documentation

- [SGS file format](https://paulbourke.net/dataformats/sgs/), by Paul Spooner, on Paul Bourke's site. He worked it out from files and marks what he did not understand.

## Samples

- [`sample.sgs`](https://github.com/belug23/city2shape/raw/e7084b6121a5f1bf62ef789ef1305f48ad59fc78/sample.sgs) (131,907 bytes): version 5.40, a town called Five Lilies
- [`big.sgs`](https://github.com/belug23/city2shape/raw/e7084b6121a5f1bf62ef789ef1305f48ad59fc78/big.sgs) (3,327,248 bytes)

## Original software

- [Roleplaying City Map Generator](https://inkwellideas.com/worldbuilding/roleplaying-city-map-generator), Windows: a copy on the site of Inkwell Ideas
- [Version 5.40](https://stargazersworld.com/2009/02/27/roleplaying-city-map-generator/), a copy on Stargazer's World, February 2009

## Related formats

None known.

## Technical specification

Text with one value on each line. Coordinates are pairs of x and y. The description does not say where they count from. The program city2shape turns the sign of y round, so y should count downwards. Some values have a space in front.

### Start of the file

| Lines | |
|---|---|
| 1 | version, for example 5.40 |
| 1 | not known, 0.9 in the description and 0.8170851 in a sample |
| 1 | name of the town |
| 1 | size of the town |
| 12 | not known: the first is 1, the others 0 |
| 4 | not known, 0 |

### Roads and water

First the number of lines, then three values that are not known (562, 0.5 and 3.5 in the example). For each line:

| Value | |
|---|---|
| kind | 0 road, 1 river, 2 lake |
| number of points | |
| width | |
| not known | 0 |
| points | x and y, each on a line of its own |

### Buildings

First their number. For each one:

| Value | |
|---|---|
| not known | 0 |
| shape | 0 four-sided, 1 round |
| place | four-sided: x and y of four corners, eight lines. Round: x, y and diameter |

### Squares and parks

First the squares, then the parks in the same way. The number at the start is one higher than the real number, because an empty entry of zeros ends the list. Then comes a value that is not known (30000). For each area:

| Value | |
|---|---|
| not known | 0 |
| number of points | |
| not known | a number with decimals |
| points | x and y, each on a line of its own |

### Walls and towers

The first value is 1 if the town has a wall and 0 if not. With 0 the trees follow at once.

| Value | |
|---|---|
| number of points of the wall | |
| thickness of the wall | |
| for each point | x, y, and 1 if it is joined to the next, else 0 |
| number of towers | |
| for each tower | 1 visible or 0 not; kind 1 round (x, y, radius) or 2 four-sided (x and y of four corners) |

### Trees

First their number, then x, y and diameter for each tree. The file ends with a line break.

## Open questions and notes

- This comes from one description. city2shape reads the parts in the same order. The start of its sample fits too
- What the unknown values do is not known. A writer can only copy them from an existing file
- The maker of the program is not named in the description

## Sources

- [SGS file format](https://paulbourke.net/dataformats/sgs/)
- Date: [Stargazer's World, 27 February 2009](https://stargazersworld.com/2009/02/27/roleplaying-city-map-generator/)
- [Inkwell Ideas](https://inkwellideas.com/worldbuilding/roleplaying-city-map-generator): the platform
- [city_converter.py](https://github.com/belug23/city2shape/blob/e7084b6121a5f1bf62ef789ef1305f48ad59fc78/city_converter.py)
