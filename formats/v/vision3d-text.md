---
id: vision3d-text
name: "Vision-3D text file"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["txt"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Paul Bourke"]
first_released: "1987"
date_basis: "sourced: the date of the description, August 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# Vision-3D text file

Vision-3D is a modelling program for the Macintosh by Paul Bourke. This is the simplest text format it reads and writes: a list of points, lines and small faces, each with its own colour and shine.

## How to recognise it

The first line has five numbers, of which the first two are whole. There is no mark.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Vision-3D | imports and exports |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Paul Bourke: Vision3D text format](https://paulbourke.net/dataformats/vision3d/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[SCENE (Paul Bourke)](../s/scene-paul-bourke.md) was planned later as a common exchange format; its first software was to come with Vision-3D.

## Technical specification

Objects follow one after another until the end of the file. Each is:

| Line | Values |
|---|---|
| first | number of vertices n (1 to 10), number of a group, strength of diffuse light, strength of reflection, gloss from 2 to 100 |
| next n | x, y, z |
| last | red, green, blue from 0 to 1 |

One vertex is a point, two are a line, three or four a flat face. Text behind the numbers in a line appears in the example and seems to be ignored.

## Open questions and notes

- The description allows up to 10 vertices in the file but says that the program works with 1 to 4.

## Sources

- [Paul Bourke: Vision3D text format](https://paulbourke.net/dataformats/vision3d/)
