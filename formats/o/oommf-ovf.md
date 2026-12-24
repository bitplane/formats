---
id: oommf-ovf
name: "OOMMF vector field"
also_known_as: ["OVF", "Simple Vector Field", "SVF"]
kinds: ["scientific or geospatial"]
extensions: ["ovf", "svf"]
mime_types: []
platforms: []
developers: ["NIST"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# OOMMF vector field

Vectors at the points of a grid, such as the direction and strength of the magnetism in a small piece of material. OOMMF, the magnetism simulator of the US standards institute NIST, writes them. The program draws them as arrows and colours.

## How to recognise it

The file starts with a line of text. In version 2.0 it is `# OOMMF OVF 2.0`. In version 1.0 it is `# OOMMF: rectangular mesh v1.0` or `# OOMMF: irregular mesh v1.0`. In version 0.0 it should be `# OOMMF: irregular mesh v0.0`, but may be missing. The extension is `.ovf`, and `.svf` for old files.

## Versions and variants

| Version | What differs |
|---|---|
| 0.0 | only text: six numbers per line, the place and the vector. Until the name was changed it was called Simple Vector Field. An irregular 1.0 file in text form can also be read as 0.0 |
| 1.0 | three numbers per point; binary data is big-endian. `v0.99` and `v0.0a0` in the first line mean the same |
| 2.0 | any number of numbers per point; binary data is little-endian |

## What opens it

| Program | What it does |
|---|---|
| mmDisp, part of [OOMMF](https://math.nist.gov/oommf/) | shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OOMMF User's Guide: OVF 0.0](https://math.nist.gov/oommf/doc/userguide20a3/userguide/OVF_0.0_format.html): the text-only version
- [OOMMF User's Guide: OVF 1.0](https://math.nist.gov/oommf/doc/userguide20a3/userguide/OVF_1.0_format.html): the full layout, with an example
- [OOMMF User's Guide: OVF 2.0](https://math.nist.gov/oommf/doc/userguide20a3/userguide/OVF_2.0_format.html): what changed

## Samples

None recorded yet.

## Original software

- [OOMMF](https://math.nist.gov/oommf/) (NIST)

## Related formats

The [Simple Vector Format](../s/simple-vector-format.md) uses the extension `.svf` too, and has nothing to do with this one. The guide says that this is why the old name was dropped.

## Technical specification

This is the layout of 1.0 and 2.0. The header is text. Every line of it starts with `#`, and `##` starts a comment that runs to the end of the line. A line holds a label, a colon and a value. Capitals and spaces in a label make no difference. A line cannot go on in the next one.

The order is:

1. the first line, with the version
2. `# Segment count: 1` (only one segment is allowed)
3. `# Begin: Segment`
4. `# Begin: Header`, the labels, `# End: Header`
5. `# Begin: Data Text`, `Data Binary 4` or `Data Binary 8`, the numbers, and the matching `# End` line
6. `# End: Segment`

### Labels

| Label | Meaning |
|---|---|
| `title`, `desc` | name and notes |
| `meshtype` | `rectangular` or `irregular` |
| `meshunit` | unit of the places, such as `nm` |
| `xmin` to `zmax` | the space covered |
| `xnodes`, `ynodes`, `znodes` | number of points each way (rectangular) |
| `xbase`, `xstepsize` and the same for y and z | first point and distance between points (rectangular) |
| `pointcount` | number of points (irregular) |
| `valueunit`, `valuemultiplier` | unit of the vectors, and a factor for them (1.0) |
| `boundary` | outline of the piece (1.0) |
| `ValueRangeMinMag`, `ValueRangeMaxMag` | smallest and largest vector, as a hint for display (1.0) |
| `valuedim` | how many numbers each point has (2.0) |
| `valueunits`, `valuelabels` | their units and names (2.0) |

### Data

Binary numbers are IEEE floats of 4 or 8 bytes. The first one is a check value, so that a reader can test the byte order:

| Size | Value | Bytes in 1.0 | Bytes in 2.0 |
|---|---|---|---|
| 4 | 1234567 | `49 96 B4 38` | `38 B4 96 49` |
| 8 | 123456789012345 | `42 DC 12 21 83 77 DE 40` | `40 DE 77 83 21 12 DC 42` |

In a rectangular grid only the vectors are stored. The points run along x first, then y, then z. In an irregular one each point has its place (x, y, z), followed by its vector.

### Version 0.0

Lines that start with `#` are comments and all others hold six numbers. Three comments mean something to OOMMF: `## File:` gives a name to show, `## Boundary-XY:` the outline of the piece as pairs of numbers, and `## Grid step:` the average size of a cell.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source. The [OOMMF User's Guide](https://math.nist.gov/oommf/doc/userguide20a3/userguide/OVF_2.0_format.html) read here is of September 2021, but the format is older
- [OOMMF User's Guide: OVF 1.0](https://math.nist.gov/oommf/doc/userguide20a3/userguide/OVF_1.0_format.html)
