---
id: ttx-font
name: "TTX font"
also_known_as: ["TTX", "FontTools XML", "OpenType font as XML"]
kinds: ["vector"]
extensions: ["ttx"]
mime_types: []
platforms: ["any"]
developers: ["FontTools"]
first_released: "1999"
date_basis: "sourced: the first release of the program; 1999-04-27"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# TTX font

A TrueType or OpenType font written out as XML text, so that one can read and change it, and turned back into a font by the same program. Each table of the font is an element. Tables that the program does not know are written as hexadecimal numbers.

## How to recognise it

XML text with the element `<ttFont sfntVersion="..." ttLibVersion="...">`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [fontTools](https://github.com/fonttools/fonttools) | its program `ttx` turns fonts into this form and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- fontTools: [`ttFont.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/ttFont.py) and one file for each table, such as [`_g_l_y_f.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/tables/_g_l_y_f.py) for the outlines

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OpenType and TrueType font](../o/opentype-font.md): the same content as bytes
- [Unified Font Object (UFO)](../u/unified-font-object.md): another font format in XML

## Technical specification

`sfntVersion` has the first four bytes of the font. Inside `ttFont` there is one element for each table, with its name. A name that XML does not allow is changed a little, such as `OS_2` for `OS/2`. An element can have `src` with the name of another file instead of content.

Letters go by their names, not by numbers. The outlines are in the table `glyf`:

- `TTGlyph` with `name` and the box around it. The box is worked out again when the font is made.
- `contour`, and in it a `pt` for each point, with `x`, `y` and `on`: 1 for a point on the line, 0 for a control point. The values are places, not differences as in the font. A point can also have `overlap="1"`, for letters whose contours overlap, and `cubic="1"`, for control points of cubic curves.
- `component` for a part taken from another letter: `glyphName`, then `x` and `y`, or `firstPt` and `secondPt` for two points to be laid on each other, then `scale`, or `scalex` and `scaley`, or with `scale01` and `scale10` between them, and `flags`.
- `instructions` with the program that fits the letter to the pixels.

Between two points on the line lies a straight line. Control points work as in [OpenType and TrueType font](../o/opentype-font.md).

`hmtx` has an `mtx` for each letter, with `name`, `width` and `lsb`, the space at its left.

Unknown tables have an element `hexdata`.

## Open questions and notes

- This page rests on the program that made the format.

## Sources

- fontTools: [`ttFont.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/ttFont.py), [`_g_l_y_f.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/tables/_g_l_y_f.py), [`_h_m_t_x.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/tables/_h_m_t_x.py), [`DefaultTable.py`](https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/Lib/fontTools/ttLib/tables/DefaultTable.py)
- Date: <https://github.com/fonttools/fonttools/blob/101a516961b9143937c860680cde43d71a93b8b8/NEWS.rst>
