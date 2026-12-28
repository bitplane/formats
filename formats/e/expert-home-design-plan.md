---
id: expert-home-design-plan
name: "Expert Home Design plan"
also_known_as: ["Expert Landscape Design plan"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Expert Software"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# Expert Home Design plan

Coloured house and garden plans from the Macintosh programs Expert Home Design and Expert Landscape Design. The two programs use the same format. It is a general drawing format with layers, groups, lines, shapes and texts, and knows nothing of walls or doors.

## How to recognise it

All eight samples begin with `00 0C 13 57 00 36 00 00 00 36 00 02`.

## Versions and variants

None known. The Windows programs of the same name were not looked at.

## What opens it

Only the original programs are known. Nothing was found that says whether they still run on a current system.

## Documentation

None found.

## Samples

- 8 plans, and 12 libraries of trees, hedges, pools and garden furniture, on [Eagles Nest Mac Collection, disc 2](https://discmaster.textfiles.com/browse/21171/), in `CAD & Drafting/ExpertHome` and `ExpertLandsc`

## Original software

- In the same folders on that disc
- Programs of the same name for other systems: [Expert 3D Home Design for Windows](https://archive.org/details/expert-3d-home-design-for-windows-1994) (1994) and [Expert Home Design for DOS](https://archive.org/details/expert-home-design), whose [manual](https://archive.org/details/expert-home-design-user-manual-expert-software) is there too. Whether they use this format is not known, and they were not opened

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from the eight plans, which hold 7,959 objects. All were read to the last byte, and the pictures look right. The 12 libraries came later and were read to the last byte in the same way, another 4,075 objects. They weren't drawn. The programs were not run or taken apart.

Numbers are big-endian. Coordinates are i16, x before y, with y going down. They are in 1/720 inch on the paper.

### File

| Part | Contents |
|---|---|
| 394 bytes | settings of the program and the page |
| 9 blocks | see below |
| fonts | for each: u16 2, height and height again, u16 1, number of the font, length of the name, name, then a filling byte if needed to come to an even number. There is no count. The list ends where the second u16 is 2 |
| 10 bytes | the same in all: `00 02 00 02 00 02 00 00 00 00` |
| objects | to the end of the file |

A block is a u16 4, the length as u32, the lower half of the length again as u16, and the data. An empty one is only the 4 and the length 0.

Block 4 has 98 bytes for each layer. They begin with the name, with its length before it. The names are often followed by leftovers.

In four of the libraries block 7 is a list and not a plain block: the 4, the number of blocks as u32, here 1, and then a block of 1,152 bytes, which are 144 patterns of 8 by 8.

Block 9 begins with the scale of the drawing. At offset 24 is the length on paper in inches, and at 28 the real length in feet, both 16.16. 0.25 and 1 mean a quarter of an inch to the foot. The room sizes written in the drawings agree with it, for two of the plans.

### Object

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 32 for an object. 0 ends a group, and nothing else follows |
| 2 | u16 | kind |
| 4 | 30 bytes | 0, except `00 40` or `00 41` in groups and `00 08` in texts |
| 34 | u16 | length of what follows |
| 36 | | the data |

| Kind | Object | Data |
|---|---|---|
| 2 | line | 38 bytes: the pen, two bytes, and two points |
| 3 | rectangle or oval | 68 bytes: the pen, the fill at 28, at 52 0 for a rectangle or 1 for an oval, two corners at 60 |
| 4 | arc | 66 bytes: the pen, the fill at 28, centre, two radii, 0, start angle and sweep in degrees. The angles count anticlockwise from the right, checked on eight arcs that make four chairs |
| 5 | polygon | 60 bytes: the pen, the fill at 28, number of points at 56, form at 58. Then the length of the points as u16, the points, and an empty block |
| 6 | group | none. Its objects follow, up to a 0 |
| 9 | text | 52 bytes: number of the font, size, two bytes, two bytes of settings, two colours, a pattern, and a box of four numbers at 34. Then the length as u16 and the letters |

The outermost groups are the layers, in the order of block 4. A layer without objects is an empty group. The last 0 is the end of the file.

The form of a polygon has two bits. 1 is closed, 2 is smooth. A smooth one was drawn as a curve that passes through the middle of each side, and looks right that way.

The pen, 28 bytes:

| Offset | Meaning |
|---|---|
| 0 | two u16 that have to do with the width. 40 in the first is a wall. See below |
| 4 | byte, 1, or 0 in 67 objects. 0 probably means that there is no outline, or no fill |
| 5 | byte, 0 or 1, not known |
| 7 | setting for lines. 2 and 5 are probably arrows at one end and at both |
| 8 | colour, red, green and blue as u16 |
| 14 | second colour, for the white parts of the pattern |
| 20 | pattern, 8 by 8 dots |

The fill is the same from offset 4 on: a setting, two colours, and a pattern. A fill of zeros in the pattern is white.

After the letters of a text come blocks with the runs of style, as the system keeps them for its text fields: a block of 32 bytes, then u16 6, a count and as many u32 with line heights, then a block of 18 bytes for each style, with height, font, size and colour.

## Open questions and notes

- The two numbers for the width of the pen. The first has its highest bit set in some objects. The second is 1 as a rule in walls, and otherwise mostly 1 more than a multiple of 24, such as 0x0241 and 0x05A1
- The second of the four numbers at 52 in rectangles and ovals: 0, 2, 3, 4 or 5
- Where a text is turned, if it can be

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
