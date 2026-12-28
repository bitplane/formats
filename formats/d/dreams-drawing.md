---
id: dreams-drawing
name: "Dreams drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Innovative Data Design"]
first_released: "<=1989"
date_basis: "sourced limit: a catalogue of 1989 lists the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "versions"]
---

# Dreams drawing

Flat drawings from Dreams, a drafting program for the Macintosh by the makers of MacDraft. All points of a drawing stand in one table, and the objects name them by number.

## How to recognise it

Begins with `PHDCDR`. The Macintosh file type is `PHDC` and the creator `PHNX`.

## Versions and variants

Only one sample was found, from version 1.0. The brochure of version 1.1 says that the program saves drawings in the Dreams format, as PICT 2 or as stationery, and that a tool turns MacDraft drawings into Dreams ones.

## What opens it

Only the original program is known.

## Documentation

None found for the format.

- [Dreams brochure](https://archive.org/details/TNM_Dreams_precision_drawing_and_drafting_tools_V_20170827_0365) by Innovative Data Design, for version 1.1, without a date

## Samples

- `Sample Elevation`, on [Eagles Nest Mac Collection, disc 2](https://discmaster.textfiles.com/browse/21171/), in `CAD & Drafting/DreamsPlotDr/Install Disk`

## Original software

- Dreams 1.0 in the same folder

## Related formats

- [MacDraft drawing](../m/macdraft-drawing.md): from the same company

## Technical specification

No description was found. This was worked out from the one sample, the front of a house with trees and two cars. All its 710 objects were read, and the picture looks right. The program was not run or taken apart. With one sample, what is said here may not hold for other drawings.

Numbers are big-endian. Coordinates are 16.16, in points of 1/72 inch on paper, with y going down. y comes before x.

### File

| Offset in the sample | Contents |
|---|---|
| 0 | `PHDCDR` and settings, 512 bytes |
| 0x200 | table of points |
| 0x142CC | table of arcs |
| 0x1476A | table of curve pieces |
| 0x14916 | number of objects as u16, then the objects |
| 0x1F944 | 38 bytes, not worked out |

Each table is a u32 with the length of what follows, the number of entries as u16, and the same again. The table of points then has a u16 with the last one in use. After that come the entries. The first is number 0 and is not used. Four zero bytes stand before the second and third table.

| Table | Entry |
|---|---|
| points | 10 bytes: u16 flags, y, x. 0x0181 for points of an object. The others are points that close an outline, and places to grab it |
| arcs | 26 bytes: u16, number of the centre, radius as 16.16, two angles as 16.16, 4 bytes, and the numbers of the start, end and middle |
| curve pieces | 10 bytes: u16, then the numbers of the 4 points of a Bezier curve |

In 25 arcs the angles are 90 and 270 for the upper half of a circle, so they count from the bottom. The 18 full circles have 0 and 0.

### Object

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | length of the rest |
| 2 | u16 | length again, less 2 |
| 4 | u32 | number of the object, an old address in memory |
| 8 | u16 | kind |
| 10 | u32 | number of the group it is in, or 0 |
| 14 | 16.16 | an angle in degrees, probably how far the object has been turned |
| 28 | u16 | probably the pattern of the line, 0 for no line |
| 30 | 2 u16 | last and first of its points in the table |
| 36 | u16 | fill in areas: 0 none, otherwise 1 or 2 |
| 38 | u16 | number of the fill in areas |
| | | the rest depends on the kind |

| Kind | Object | Data |
|---|---|---|
| 0x0003 | freehand outline, not sure | at 42 the number of points, then the points |
| 0x0004 | polygon or row of lines | the same |
| 0x000A | rectangle | at 40 its 4 points |
| 0x000B | rectangle, probably with round corners | at 40 its 4 points, and at 50 one more |
| 0x0014, 0x0015 | circle, arc | at 40 the number in the table of arcs, as u32 |
| 0x001E, 0x001F | curve | at 42 the number of pieces, then their numbers |
| 0x0028 | text | one in the sample, with the fonts and sizes after the letters |
| 0x8001 | line | at 38 its 2 points |
| 0x8033 | group | at 36 the number of objects, then their numbers as u32 |

All 40 groups name objects that exist. Where an object names a group, that exists too. No point belongs to two objects.

## Open questions and notes

- Layers, colours and scale, which are probably in the first 512 bytes
- The two kinds of fill
- Dimensions, of which there are none in the sample

## Sources

- Layout: worked out for this page from the sample on DiscMaster, December 2026
- Date, as a limit: [NeXT Software and Peripherals, Fall 1989](https://archive.org/details/nextsoftwareandperipheralsfall1989), which announces Dreams for NeXT computers
- [Dreams brochure](https://archive.org/details/TNM_Dreams_precision_drawing_and_drafting_tools_V_20170827_0365)
