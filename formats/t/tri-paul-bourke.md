---
id: tri-paul-bourke
name: "TRI (Paul Bourke)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["tri"]
mime_types: []
platforms: []
developers: ["Paul Bourke"]
first_released: "2001"
date_basis: "sourced: the date of the description, December 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples"]
---

# TRI (Paul Bourke)

A plain text list of triangles with a normal and a colour at each corner, described by Paul Bourke in December 2001.

## How to recognise it

The first line has two whole numbers. Lines with nine numbers follow, then lines with three whole numbers. There is no mark.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Paul Bourke: TRI file format](https://paulbourke.net/dataformats/tri/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[VEF (vertices, edges, faces)](../v/vertex-edge-face.md) is a similar list without normals and colours. Many other formats have the ending `.tri`.

## Technical specification

| Part | Lines |
|---|---|
| first line | number of vertices, number of triangles |
| vertices | position x y z, normal x y z of length 1, colour red green blue from 0 to 1 |
| triangles | the numbers of three vertices, counted from 0 |

## Open questions and notes

- The description does not say in which direction the corners run.

## Sources

- [Paul Bourke: TRI file format](https://paulbourke.net/dataformats/tri/)
