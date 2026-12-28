---
id: loni-triangle-model
name: "LONI triangle model"
also_known_as: ["TM"]
kinds: ["3D model or scene"]
extensions: ["tm"]
mime_types: []
platforms: []
developers: ["Brad Payne", "UCLA Laboratory of Neuro Imaging"]
first_released: "1996"
date_basis: "sourced limit: the date of the description, October 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "original software"]
---

# LONI triangle model

Files of the Laboratory of Neuro Imaging (LONI) in Los Angeles with surfaces made of triangles, such as the surface of a brain. The format is a cut-down form of the Movie.BYU file.

## How to recognise it

The first line has two whole numbers. As many lines with three numbers follow as the first of them says, then lines with three whole numbers, of which the third is negative.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| tm to DXF | example by Paul Bourke in C; writes a DXF file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TM format](https://paulbourke.net/dataformats/tm/) by Brad Payne, collected by Paul Bourke

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The [list of programs](https://www.loni.usc.edu/research/software) of the laboratory names none for this format, and the formats named for its ShapeViewer do not include it.

## Related formats

[MOVIE.BYU geometry](../m/movie-byu.md) is the older format from which this one comes.

## Technical specification

The file is text. Numbers can be written in any way that C's `scanf` accepts.

| Part | Lines |
|---|---|
| first line | number of points and number of triangles |
| points | x, y, z, one point in a line |
| triangles | the numbers of three points, counted from 1; the third has a minus sign |

The order of the points sets the direction of the normal, so `1 2 -3` and `2 3 -1` are the same and `1 3 -2` is the reverse. Points should be shared between triangles, so that a program can draw a smooth surface.

## Open questions and notes

- The description does not say whether the outside is seen clockwise or counter-clockwise.
- The converter to DXF calls the data a "UCLA model".

## Sources

- [TM format](https://paulbourke.net/dataformats/tm/)
- [Software of LONI](https://www.loni.usc.edu/research/software) and its [ShapeViewer](https://www.loni.usc.edu/research/software?name=ShapeViewer)
