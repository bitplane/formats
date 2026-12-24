---
id: hypack-border
name: "HYPACK border file"
also_known_as: ["BRD", "B84"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["brd", "b84"]
mime_types: []
platforms: ["Windows"]
developers: ["HYPACK (Xylem)"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software"]
---

# HYPACK border file

The outline of a survey area in the survey program HYPACK. HYPACK uses it to filter its data: only one side of the line counts.

## How to recognise it

A text file with exactly two numbers on each line, separated by one space, and nothing else. The first line and the line before the last are the same.

## Versions and variants

| Ending | Coordinates |
|---|---|
| `.brd` | x and y in the grid of the project; the file doesn't say which grid |
| `.b84` | Longitude and latitude in WGS 84 |

## What opens it

| Program | What it does |
|---|---|
| FME | reads and writes the format (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME, HYPACK border reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/hypackbrd/hypackbrd.htm): the whole format with an example.
- [HYPACK, importing text data](https://prod.xylem.com/siteassets/brand/hypack/resources/newsletter/2013/importing-text-data.pdf): PDF. How to make a border file from a list of points.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each line is one point, x and then y.

1. The points of the outline, one after another. The last of them repeats the first, so the outline is closed.
2. One more line with a point that isn't on the outline. It lies on the side that counts: inside, or outside.

There is no header, no number of points and no unit.

## Open questions and notes

- Other programs use the ending `.brd` for circuit boards and other things.

## Sources

- Date: no source
- [FME, HYPACK border reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/hypackbrd/hypackbrd.htm)
- [HYPACK, importing text data](https://prod.xylem.com/siteassets/brand/hypack/resources/newsletter/2013/importing-text-data.pdf)
