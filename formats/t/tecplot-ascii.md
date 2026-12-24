---
id: tecplot-ascii
name: "Tecplot text file"
also_known_as: ["Tecplot ASCII data", "TP file"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["tp", "dat", "plt"]
mime_types: []
platforms: []
developers: ["Tecplot"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "platform", "official document", "software that opens it"]
---

# Tecplot text file

Values at points, for curves, surfaces and 3D bodies, written as text for the plotting program Tecplot. Labels and simple shapes can stand in the same file.

## How to recognise it

No signature. The first lines mostly start with `TITLE` or `VARIABLES`, and a line with `ZONE` follows.

## Versions and variants

- Points in order (a line, a grid or a block)
- Finite elements: points and a list that joins them
- Tecplot also has a binary form, which this page doesn't cover

## What opens it

None known.

## Documentation

- Paul Bourke, [TP - TecPlot ascii format](https://paulbourke.net/dataformats/tp/), a summary of the user manual

## Samples

- An example on the page by Paul Bourke

## Original software

- Tecplot

## Related formats



## Technical specification

A line that starts with `#` is a remark. A `\` in front of a quotation mark keeps it as part of a text.

**Head:** `TITLE="…"` and `VARIABLES="X" "Y" "Z" "Density"`, the names of the values. The first ones are usually the coordinates.

**Zones.** Each block of data begins with `ZONE` and these settings:

| Setting | Meaning |
| --- | --- |
| `T="…"` | title |
| `I=`, `J=`, `K=` | number of points in each direction, for points in order |
| `F=` | `POINT` or `BLOCK` for points in order, `FEPOINT` or `FEBLOCK` for finite elements |
| `N=`, `E=` | number of points and of elements |
| `ET=` | `TRIANGLE`, `QUADRILATERAL`, `TETRAHEDRON` or `BRICK` |
| `C=` | colour: `WHITE`, `BLACK`, `RED`, `GREEN`, `BLUE`, `CYAN`, `YELLOW`, `PURPLE`, `CUST1` to `CUST8` |
| `D=(…)` | values that are taken over from the zone before |
| `DT=(…)` | type of each value: `SINGLE`, `DOUBLE`, `LONGINT`, `SHORTINT`, `BYTE`, `BIT` |
| `NV=` | value that holds the number of the point |

**Labels and shapes:**

- `TEXT X=100, Y=20, C=RED, T="…"` writes a text.
- `GEOMETRY T=SQUARE, X=…, Y=…` is followed by the length of a side, `T=RECTANGLE` by width and height, `T=CIRCLE` by the radius. There are also lines and other shapes.
- `CUSTOMLABEL` sets words for the marks on an axis.

## Open questions and notes

- The names suggest that `POINT` gives all values of a point together and `BLOCK` all points for one value after the other. The description doesn't explain them, and it doesn't tell how the list of the elements counts the points.
- This rests on one description. No search for a reader was made.

## Sources

- Date: no source
- [TP - TecPlot ascii format](https://paulbourke.net/dataformats/tp/)
