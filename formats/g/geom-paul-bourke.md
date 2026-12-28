---
id: geom-paul-bourke
name: "Geom (Paul Bourke)"
also_known_as: ["geom"]
kinds: ["3D model or scene"]
extensions: ["geom"]
mime_types: []
platforms: []
developers: ["Paul Bourke"]
first_released: "1999"
date_basis: "sourced"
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

# Geom (Paul Bourke)

Geom is a plain list of points, lines, facets and simple bodies, one to a line, meant to be written by small programs and shown by a viewer. Paul Bourke described it in July 1999.

## How to recognise it

There is no mark. Each line starts with a short name of a shape, such as `f3`, `l` or `s`, followed by numbers.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found, apart from the author's own, which the description doesn't name.

## Documentation

- [Geom format, by Paul Bourke](https://paulbourke.net/dataformats/geom/)

## Samples

None recorded yet.

## Original software

Not found. The items of the Internet Archive were searched by title and maker. The author names no program.

## Related formats

[SCENE (Paul Bourke)](../s/scene-paul-bourke.md) is an earlier and richer format by the same author. [TRI (Paul Bourke)](../t/tri-paul-bourke.md) holds only triangles.

## Technical specification

Words are separated by white space. What follows the last expected value on a line is a comment, and so is a line that starts with `#`. Points and vectors are three numbers, colours are red, green and blue from 0 to 1.

| Name | Shape | Values |
|---|---|---|
| `s` | sphere | centre, radius, colour |
| `st` | textured sphere | centre, radius, colour, name of a TGA file |
| `d` | disk | centre, normal, inner radius, outer radius, colour |
| `c` | cone | two end points, two radii, colour |
| `t` | torus or text, see below | |
| `p` | point | position, colour |
| `P` | thick point | position, colour, size in pixels |
| `i` | point light | position, colour |
| `l` | line | two points, colour |
| `L` | thick line | two points, colour, width |
| `lc` | line with two colours | two points, two colours |
| `f3` `f4` | facet with 3 or 4 corners | corners, one colour |
| `f3n` `f4n` | the same with normals | corners, normals, one colour |
| `f3c` `f4c` | the same with colours | corners, a colour for each |
| `f3nc` `f4nc` | with both | corners, normals, colours |
| `f4t` | textured facet | four corners, colour, name of a TGA file, scale, `o` or `t` (opaque or transparent) |
| `m` | marker | type (0 tetrahedron, 1 plus, 2 cube, 3 octahedron), size, position, colour |

Where no normals are given, a viewer takes the cross product of the first three corners.

## Open questions and notes

- The description gives the name `t` to two shapes: a torus (centre, axis, two radii, colour) and a text (position, direction to the right, direction up, colour, the text). The arrow beside the second suggests an addition. How a reader tells them apart is not said.
- The range of the colours and the text `# …` are taken from the example in the description.

## Sources

- [Geom format, by Paul Bourke](https://paulbourke.net/dataformats/geom/)
