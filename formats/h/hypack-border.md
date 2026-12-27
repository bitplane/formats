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
needs: ["date", "samples"]
---

# HYPACK border file

The outline of a survey area in the survey program HYPACK. HYPACK uses it to filter its data: only one side of the line counts. The program came from Coastal Oceanographics, which later took the name HYPACK and now belongs to Xylem.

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

- [HYPACK, programs and updates](https://www.xylem.com/en-sk/brands/hypack/support/programs-and-updates/): the maker's page with the full programs of the last years, for customers with a maintenance plan
- [HYPACK 2018, 18.1.18](https://archive.org/details/HYPACK201818.1.18X64), 64 bits, on the Internet Archive

The first HYPACK was sold in 1987, and the first one for Windows came in 1992. No copy of those was found. When border files came in isn't known.

None of them was opened for this page.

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
- [Maritime Reporter, July 1997, page 18](https://magazines.marinelink.com/Magazines/MaritimeReporter/199707/page/18): Coastal Oceanographics, 1987 and 1992
- [HYPACK, programs and updates](https://www.xylem.com/en-sk/brands/hypack/support/programs-and-updates/)
- [Marine Technology News on HYPACK](https://www.marinetechnologynews.com/news/hypack-499287): "formerly Coastal Oceanographics"
