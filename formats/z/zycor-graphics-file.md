---
id: zycor-graphics-file
name: "Zycor Graphics File"
also_known_as: ["ZGF", "Landmark ZGF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["zgf"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "samples", "second reader"]
---

# Zycor Graphics File

The Zycor Graphics File stores finished maps of the Zycor programs, now known under the name of Landmark: borders, title blocks, contours and wells, as lines, areas, symbols and text.

## How to recognise it

- By the ending `.zgf`. No signature is recorded.

## Versions and variants

- None are named.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zgf/zgf.htm), an overview of the structure.
- [FME's list of the elements](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zgf/Feature_Representation.htm), with the values of each field.

## Samples

None recorded yet.

## Original software

- The Zycor programs, of Landmark.

## Related formats

- [Z-MAP Plus vector data](../z/zmap-plus-vector.md) and [ZMap Plus grid](../z/zmap-plus-grid.md), map data of the same family.

## Technical specification

The order of the bytes in the file is not known. The structure has three levels:

1. A **Major Graphics Unit** is a whole picture. It has a name (up to 76 characters), a type (up to 4 characters), a status (a value other than zero may mean that the picture shouldn't be shown) and its own table of colours, with numbers from 0 to 255.
2. A **Logical Graphics Block** is a part of the picture, such as the border, the title block, a contour or a posted well. It has a number for the kind of part and an "ignore" value: below zero, the block is to be skipped.
3. **Elements** are the drawing itself.

| Element | Fields |
|---|---|
| Polyline | points, line type, width, colour, smoothing, up to three lengths of dashes and gaps, direction, distance and length of hachures, symbol number and height |
| Polygon | points and colour; always filled |
| Text | string, position, height, angle in degrees, font, justification, colour |
| Marker | one or more points, symbol number, height, colour |
| Clip window | a rectangle, and 1 if later elements are to be clipped to it, 0 if not |
| Application data | a number and text, not drawn |

| Value | Line type | Font | Justification of text | Units |
|---|---|---|---|---|
| 1 | normal | Zycor's original | lower left | the user's (map) |
| 2 | dashed | Roman Simplex | lower right | plotter |
| 3 | bold | Roman Complex | centre | normalised, 0 to 1 |
| 4 | with hachures | Italics | | |
| 5 | with hachures | Duplex | | |
| 6 | double dashed | | | |
| 7 | triple dashed | | | |

A normal or bold line whose symbol number isn't 0 has that symbol at each of its points. The elements have two dimensions and no attributes.

## Open questions and notes

- Known only from the help pages of one program. Whether the file is text or binary is not said.

## Sources

- Date: no source
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zgf/zgf.htm)
- [FME's list of the elements](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/zgf/Feature_Representation.htm)
