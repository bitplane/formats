---
id: seeyou-map-description-mds
name: "SeeYou map description file"
also_known_as: ["Map Description File"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["mds"]
mime_types: []
platforms: ["Windows"]
developers: ["Naviter"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# SeeYou map description file

A list of map pictures for SeeYou, Naviter's flight planning program for gliders. Each line names a picture and gives the coordinates of two corners. The pictures are ordinary BMP or JPEG files.

## How to recognise it

A text file with the ending `.mds`. Each line has a file name and five numbers, separated by commas.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SeeYou | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SeeYou Help](http://download.naviter.com/docs/seeyou.pdf), 1995–2012, by Naviter: the section on raster maps explains the file.
- [SeeYou user manual, December 2007](https://archive.org/details/manualzilla-id-5797776), by Naviter: has the same section on map description files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

One line for each picture, with these fields:

1. name of the picture file
2. longitude of the upper left corner
3. latitude of the upper left corner
4. longitude of the lower right corner
5. latitude of the lower right corner
6. priority

The pictures are BMP or JPG, and north must be at the top. The manual recommends pieces of at most 1 × 1 degree.

## Open questions and notes

- SeeYou's own map format CMR holds pictures that already have their place. The manual doesn't describe it.

## Sources

- Date, as a limit: [SeeYou user manual, December 2007](https://archive.org/details/manualzilla-id-5797776), updated 13 December 2007
- [SeeYou Help](http://download.naviter.com/docs/seeyou.pdf)
