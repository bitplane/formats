---
id: sdml-clr
name: "Spatial Data Modelling Language (SDML)"
also_known_as: ["Spatial Data Modeling Language", "CLRview model"]
kinds: ["3D model or scene"]
extensions: ["sdm", "sdml"]
mime_types: []
platforms: []
developers: ["CLR"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["platforms", "samples", "original software"]
---

# Spatial Data Modelling Language (SDML)

A plain text format for landscapes, buildings and maps in three dimensions. Surfaces can carry pictures and links to web pages, and other surfaces start a link when a visitor walks over them. It belongs to the programs CLRview, CLRMosaic and PolyTRIM. Version 1.0 is dated 5 February 1995.

## How to recognise it

Version 1.0 has `/* Version: 1.0` in the first line. Later lines start with words like `vl`, `poly` and `vi`.

## Versions and variants

- The older format comes from the text files of CLRview and PolyTRIM.
- Version 1.0, described here. The older readers crashed on it.

## What opens it

None known.

## Documentation

- [Spatial Data Modelling Language](https://paulbourke.net/dataformats/sdml/), a copy of the makers' text

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [VRML](../v/vrml.md)

## Technical specification

One command in each line, with the values after it, separated by spaces. A line with `/*` is a comment.

| Command | Meaning |
|---|---|
| `title` | title of the model |
| `name` | starts a layer |
| `terrain` | this layer is the ground |
| `trigger over` | surfaces of this layer can't be seen; walking over them opens their link |
| `texture 1 address` | put the picture on every surface by itself |
| `texture 2 address` | put it over all surfaces as one sheet, for example an air photo |
| `vl n` | n points follow, one line each with x, y and z |
| `col r g b` | colour, 0.0 to 1.0, with an optional fourth value for the opacity |
| `url address` | link for the surfaces after it |
| `poly`, `line` | what the next `vi` draws: a surface or a line |
| `vi a b c ...` | numbers of the points, from 0 |
| `defattrib`, `attribvalindex`, `aindex` | a table with further values, and the row that belongs to a surface |

Then come the views. The last one is where the visitor starts.

| Command | Meaning |
|---|---|
| `view` | name of a view |
| `eye x y z x y z` | place of the visitor and the point looked at. More than one `eye` makes an animation |
| `clip near`, `clip far` | nearest and farthest distance that is drawn |
| `fov` | angle of view |
| `speed horiz`, `vert`, `rot`, `tilt` | speed of moving and turning |
| `display` | `individual`, `off`, `wire`, `solid` or `outline`, for all layers or a named one |
| `displaymode` | `2D` or `3D` |

## Open questions and notes

- This page rests on the makers' text alone.
- The text counts the points after `vl` in an unclear way ("#verts+1"). In its example the number is 46, 45 points follow, and they are used with the numbers 0 to 44.

## Sources

- Date: <https://paulbourke.net/dataformats/sdml/>
- [Spatial Data Modelling Language](https://paulbourke.net/dataformats/sdml/)
