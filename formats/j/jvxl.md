---
id: jvxl
name: "Jmol voxel data (JVXL)"
also_known_as: ["Jmol VXL", "JVXL surface"]
kinds: ["3D model or scene"]
extensions: ["jvxl"]
mime_types: []
platforms: []
developers: ["Jmol project"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Jmol voxel data (JVXL)

JVXL is the format in which the molecule viewer Jmol saves surfaces, for example the shape of an electron cloud. A usual file for such a surface has a number for every point of a box. JVXL only keeps which points lie inside, and where the surface cuts the lines between the points. This takes far less space.

## How to recognise it

The newer form is XML with the root tag `<jvxl` and a `version`. The older form is text and begins like a "cube" file: two lines of comment, a line with a count of atoms and the start point, and three lines for the box.

## Versions and variants

| Version | Form |
|---|---|
| 1.x and 2.0 | text |
| 2.1 and later | XML; 2.2 can also keep edges of triangles, 2.3 can write numbers without the short code, 2.4 (2025) knows surfaces that are clear only in part |

## What opens it

| Program | What it does |
|---|---|
| Jmol | writes and reads both forms, also in its form for the browser, JSmol |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Jmol's own wiki describes the format; it was not opened for this page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[Gaussian cube file](../g/gaussian-cube.md) is the kind of file that Jmol usually starts from.

## Technical specification

Box

`jvxlVolumeData` has the start point `origin` and three tags `jvxlVolumeVector`, each with a `count` of points and the `vector` of one step. A file made without a box has no vectors.

Surfaces

`jvxlSurfaceSet` holds one or more `jvxlSurface`. Each has `jvxlSurfaceInfo` with the settings, such as the cut-off value, colours and the smallest and largest value, and `jvxlSurfaceData` with the data itself:

- `jvxlEdgeData`: which points of the box lie inside, and one character for each line between two points that the surface cuts. The character says how far along the line the cut is.
- `jvxlColorData`: one character for each corner of the surface, for colouring by a value
- `jvxlContourData`: lines of equal height
- `jvxlVertexData` and `jvxlTriangleData`: a plain list of points and triangles, for surfaces that did not come from a box

Short code for numbers

A number between a lowest and a highest value becomes one of 90 characters, counted from character 35 (`#`): character = 35 + the whole part of (value × 90), for a value from 0 to 1. Character 92, the backslash, is replaced by `!`. Character 125, `}`, means that there is no value. For finer steps ("base90f2") each value takes two characters.

Short code for sets of points

The older way is a row of counts in turn: so many points outside, so many inside, so many outside, and so on. The newer way, "base90+35", begins with `-` and writes these counts in the same 90 characters. A count below 90 is one character. A larger count is `}`, then its digits to the base 90, the lowest digit first, and a space.

Repeats

A character that is followed by at least four more of its kind is written once, then `~`, the number of the further ones, and a space. Spaces and tabs are not shortened. In XML files `~` also protects the characters `&` and `<`.

## Open questions and notes

The class comment and the code of Jmol are the only sources; the exact order in which the points and lines of the box are visited was not worked out here. The XML form can have the data packed or as separate attributes.

- Still to find: a specification, if one was published

## Sources

- [Jmol, JvxlCoder.java: writer and the short codes](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/jvxl/data/JvxlCoder.java)
- [Jmol, JvxlReader.java: the text form](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/jvxl/readers/JvxlReader.java)
- [Jmol, JvxlXmlReader.java: the XML form](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/jvxl/readers/JvxlXmlReader.java)
- [Jmol, VolumeData.java: the box](https://github.com/BobHanson/Jmol-SwingJS/blob/d4af53b73b5ff900ae334df6bef6c137f12109f6/src/org/jmol/jvxl/data/VolumeData.java)
