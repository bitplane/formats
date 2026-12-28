---
id: scene-paul-bourke
name: "SCENE (Paul Bourke)"
also_known_as: ["SCENE"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: []
developers: ["Paul Bourke"]
first_released: "1994"
date_basis: "sourced: draft 2 of 29 August 1994"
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

# SCENE (Paul Bourke)

SCENE was a proposal for exchanging 3D models between programs, by Paul Bourke. His complaint was that DXF could hold too little and that RIB was only fit for one renderer. The draft promised example code, translators and viewers. An export from his Macintosh modeller Vision3D was to come first. We don't know how much of that was made.

## How to recognise it

There is no mark. The file is text, with lines that start with words such as `Material`, `Transformation`, `Polygon` or `Tube`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [SCENE format, draft 2, by Paul Bourke](https://paulbourke.net/dataformats/scene/)

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. Paul Bourke's [page on the format](https://paulbourke.net/dataformats/scene/) offers no program.

## Related formats

[Vision-3D text file](../v/vision3d-text.md) is a text format of the author's modeller. [Geom (Paul Bourke)](../g/geom-paul-bourke.md) is his later, simpler list of shapes.

## Technical specification

A file is lines of words, separated by white space. Case matters. Any line that doesn't start with a known word, and doesn't continue the values of one, is a comment, so that new words don't stop old programs. `#` marks a comment too.

| Line | Values |
|---|---|
| `Material` | name, surface (such as plastic or metal), red, green, blue, specularity, transparency; all numbers from 0 to 1, transparency 1 is clear |
| `Transformation` | name, number of steps, the steps |
| `Instance` | name of another file, transformation; not nested |
| `Point` `Line` `Polygon` | number of points, the points |
| `Grid` | n, m, then n times m points, row after row |
| `Mesh` | `TRUE` or `FALSE` for closed ends, n layers, m points in each, the points |
| `Tube` | `TRUE` or `FALSE` for closed ends, n, then n times a point and a radius |
| `Sphere` | n, then n times a centre and a radius |
| `Disk` | n, then n times a centre, a normal, the inner and the outer radius |

All shapes, from `Point` on, begin with a name, a material and a transformation. The transformation `NONE` always exists and does nothing.

The steps of a transformation are carried out in the order written: `TX`, `TY`, `TZ` (shift), `S` (one scale for all axes), `RX`, `RY`, `RZ` (turn, in degrees, clockwise when looking along the positive axis), `MX`, `MY`, `MZ` (mirror).

Coordinates are right-handed. The author suggests x to the right, z up and y into the picture. Metres are assumed unless a comment says otherwise. Surfaces have two sides.

## Open questions and notes

None recorded yet.

## Sources

- [SCENE format, draft 2, by Paul Bourke](https://paulbourke.net/dataformats/scene/)
