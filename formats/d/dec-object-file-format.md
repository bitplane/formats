---
id: dec-object-file-format
name: "DEC Object File Format (OFF)"
also_known_as: ["DEC-WSE Object File Format", "OFF"]
kinds: ["3D model or scene"]
extensions: ["off", "aoff", "geom", "bgeom"]
mime_types: []
platforms: ["Unix"]
developers: ["Digital Equipment Corporation"]
first_released: "1986"
date_basis: "exact: the first date in the format's own document, 6 November 1986"
registry_ids:
  just_solve: "OFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# DEC Object File Format (OFF)

This is the first format called OFF. Randi J. Rost wrote it at DEC's Workstation Systems Engineering group in Palo Alto, for exchanging 3D objects. An object is a small header file that names other files. Each of those holds one property, such as the shape, the colours or the normals.

## How to recognise it

Header files end in `.aoff` when the data files are text and `.off` when they are binary. The header is always text, with lines such as `name`, `author` and `geometry indexed_poly fff cube.geom`.

Binary data files start with a 32-bit number:

| Number | Kind of file |
|---|---|
| `FEEDFEED` | indexed polygons |
| `BEEFBEEF` | generic |
| `BADBADBA` | indexed |

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found. The document describes DEC's own C library `libobj.a`.

## Documentation

- [Object File Format, by Randi J. Rost, version of October 1989](http://cd.textfiles.com/graphics16000/FORMATS/OFF/OFF.DOC)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Object File Format (Geomview OFF)](../o/object-file-format-off.md): the better known format with the same name, in a single file

## Technical specification

**Header file.** The first lines give `name`, `description`, `author`, `copyright` and `type` (`polyline` or `polygon`). Every other line has four parts: property, type of the data, format of the data, and a file name or the values themselves.

| Type | Data file |
|---|---|
| `default` | none: the values stand in the header and apply to the whole object |
| `generic` | a count, then the items |
| `indexed` | number of items and of indices, the items, the indices |
| `indexed_poly` | number of points, polygons and edges, the points, then for each polygon a count and point numbers |

Indices are counted from 1. The format of an item is a row of letters, for example `fff` for three floats: `f` float, `d` double, `i` integer, `h` short, `b` byte, `s` string.

| Property | Usual type | Endings (text, binary) |
|---|---|---|
| `geometry` | `indexed_poly` | `.geom`, `.bgeom` |
| `polygon_colors` | `generic` or `indexed` | `.pcol`, `.bpcol`; `.ipcol`, `.bipcol` |
| `vertex_colors` | `generic` or `indexed` | `.vcol`, `.bvcol`; `.ivcol`, `.bivcol` |
| `polygon_normals` | `generic` | `.pnorm`, `.bpnorm` |
| `vertex_normals` | `generic` | `.vnorm`, `.bvnorm` |
| `back_faces` | `default` | `cull`, `display` or `reverse` |
| `vertex_order` | `default` | `clockwise` or `counter-clockwise` |
| `diffuse_coef`, `specular_coef`, `specular_power` | `default` | one float each |
| `bounding_box` | `default` | six floats |

**Binary data files.** Each begins with a 32-bit number for its kind (generic, indexed or indexed polygon). The text gives only the names of these three constants, not their values. The counts have 32 bits, indices 16 bits. Items are padded to a multiple of 4 bytes. In an indexed polygon file, the corner counts of all polygons come first, then all indices.

All files of an object lie in one folder. The library looks for them along the path in the variable `OBJ_PATH`.

## Open questions and notes

- The document does not state the byte order of binary files, and we found no second reader.
- The document's example of a cube uses `vertex_order clockwise`.

## Sources

- [Object File Format, by Randi J. Rost, version of October 1989](http://cd.textfiles.com/graphics16000/FORMATS/OFF/OFF.DOC)
