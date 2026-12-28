---
id: penmetrics-grd
name: "FieldNotes GRD"
also_known_as: ["PenMetrics GRD"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["grd"]
mime_types: []
platforms: ["Windows"]
developers: ["PenMetrics"]
first_released: "<=1995"
date_basis: "sourced limit: a manual of the program is from 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# FieldNotes GRD

Drawings of FieldNotes, a program by PenMetrics for collecting map data outdoors with a pen computer. Besides the usual shapes, a drawing can hold pieces of ink, which are stored as pictures. The file is binary; the arrangement of its bytes is not known here.

## How to recognise it

- No mark is known. Many other formats, most of them grids, use the ending `.grd`

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/grd/grd.htm) | commercial converter, reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/grd/grd.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/grd/Feature_Representation.htm)
- [ProbeCorder manual](https://archive.org/details/DTIC_ADA286971), US Army, about a program for archaeologists that works inside FieldNotes. It shows how a map is opened as a `.GRD` file, and says that FieldNotes 4.0 runs on Windows 3.1

## Samples

None recorded yet.

## Original software

FieldNotes.

## Related formats

None known.

## Technical specification

Known from FME's description:

- Shapes are point, line, line of many points, rectangle, circle, ellipse, arc, inserted block, text, ink, and lines of a further kind called "ms-pline"
- Shapes lie on layers. Colour, line type and width can be the shape's own, or come from its layer or block
- The file has five sections: head, line types, layers, blocks, shapes. FME compares this to AutoCAD's files
- A rectangle can't be turned
- Colours are the numbers below
- Fillings are 0 solid, 1 and 4 diagonal lines, 2 cross, 3 diagonal in both directions, 5 horizontal, 6 vertical, 7 as the layer, 8 as the block
- The sign of a point is a number for the inner part (0 dot, 1 none, 2 plus, 3 cross, 4 vertical line) plus one for the frame (0 none, 32 circle, 64 square, 96 both)
- A pen has a width in map units or in pixels, or is a hairline
- Line types have a name of up to 50 characters and at most 12 dashes and gaps
- A shape can have a note of up to 254 characters with its own place, and a key into a database

| Colour | | Colour | |
|---|---|---|---|
| 0 | black | 8 | grey |
| 1 | blue | 9 | light blue |
| 2 | green | 10 | light green |
| 3 | cyan | 11 | light cyan |
| 4 | red | 12 | light red |
| 5 | magenta | 13 | light magenta |
| 6 | brown | 14 | yellow |
| 7 | light grey | 15 | white |

16 is transparent for a filling and "visible" for a pen, 17 is the colour of the layer and 18 that of the block.

The arrangement of the bytes is not known.

## Open questions and notes

None.

## Sources

- Date: [ProbeCorder manual](https://archive.org/details/DTIC_ADA286971), which cites a manual of FieldNotes from 1995
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/grd/grd.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/grd/Feature_Representation.htm)
- [ProbeCorder manual](https://archive.org/details/DTIC_ADA286971)
