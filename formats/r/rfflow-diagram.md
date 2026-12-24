---
id: rfflow-diagram
name: "RFFlow diagram"
also_known_as: ["RFFlow flowchart"]
kinds: ["vector"]
extensions: ["flo"]
mime_types: []
platforms: ["Windows"]
developers: ["RFF Electronics"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rfFlowDiagram"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# RFFlow diagram

Diagrams from RFFlow, a program for Windows that draws flowcharts, organisation charts and similar pictures. It is still sold.

## How to recognise it

It begins with `RFLO` and a digit: `1`, `4`, `5` or `6` in the samples. The extension is `.flo`.

## Versions and variants

| First letters | Header | Size of an object | Numbers |
|---|---|---|---|
| `RFLO1` | 12 | 28 | i16 |
| `RFLO4` | 2422 | 32 | i16 |
| `RFLO5` | 2566 | 64 | i16 |
| `RFLO6` | 2112 | 160 | i32 |

No `RFLO2` or `RFLO3` was found. The digit isn't the version of the program: trial copies of version 4 come with `RFLO6` files.

## What opens it

| Program | What it does |
|---|---|
| [RFFlow](https://www.rfflow.com/) (closed, Windows) | the original program, with a free trial |

## Documentation

No description of the format was found.

## Samples

- 46 different files on [DiscMaster](https://discmaster.textfiles.com/search?format=rfFlowDiagram), many of them the maker's own examples

## Original software

- [RFFlow](https://www.rfflow.com/), current version
- Trial copies of version 4 on [DiscMaster](https://discmaster.textfiles.com/search?format=rfFlowDiagram), beside the samples

## Related formats

None known.

## Technical specification

Worked out from the samples. In all 46 the header, the objects and the texts add up to the size of the file. Every text is used by an object, and pictures of 40 look right with boxes in place of the shapes.

The low byte comes first. After the header come the objects, and after them the texts, one after another with a zero at the end of each.

| | Length of all texts | Number of objects |
|---|---|---|
| 1, 4, 5 | u32 at 6 | u16 at 10 |
| 6 | u32 at 8 | u32 at 12 |

The first object is always empty. In 4 and 5 some of the first ones are only settings of the tools. They have no size; skip them.

| Field | 1 and 4 | 5 | 6 |
|---|---|---|---|
| corners of the box: left, top, right, bottom | 0 | 2 | 0 |
| number of the shape | 8, u8 | 1, u8 | 93, u16 |
| kind | 9, u8 | 0, u8 | 92, u8 |
| first point, x and y | 11 | 10 | 16 |
| second point, for lines | 15 | 14 | 24 |
| place of its text, u32, from the start of the texts; 0 for none | 19 | 18 | 48 |
| colour of the fill, RGB | | 33 | 109 |
| name of the shape, such as `Laser Printer` | | | 120 |

Y points up. The unit is one step of the program's grid.

Kinds 13, 18, 20 and 23 are lines: 13 along the grid, 18 at any angle, 20 curved. 14 is a text. The others are shapes. Kind and number together say which shape it is, and the picture of the shape is in the program's own files and not in the diagram.

In version 6 a text can have marks in it: `\s10` for the size, `\b1` for bold, `\c1` and `\n` for a new line. The first is probably in points.

A line doesn't say which shapes it joins. Its ends only lie on them. No field was found that names a shape, in 783 line ends that touch exactly one.

## Open questions and notes

- The shapes themselves
- How bent curves are kept, and arrowheads. Probably the numbers at 32 to 80 and the byte at 119 in version 6
- `RFLO6` files from version 5 of the program weren't seen

## Sources

- <https://www.rfflow.com/>
- <https://discmaster.textfiles.com/search?format=rfFlowDiagram>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `rfFlowDiagram`
