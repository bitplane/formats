---
id: home-plan-pro-drawing
name: "Home Plan Pro drawing"
also_known_as: ["HomePro"]
kinds: ["vector"]
extensions: ["pln"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homePlanPro5Plan"]
opened_by: "nothing found"
status: researched
needs: ["date", "developer"]
---

# Home Plan Pro drawing

Flat house plans from Home Plan Pro, a drawing program for Windows. Walls and windows are plain shapes, and all objects have the same size in the file.

## How to recognise it

Begins with `10 40 42 0F 00 80 84 1E 00`. At offset 37 stands `HomePro` or `HPP v4.5`, with its length in the byte before it. The extension is `.pln`.

## Versions and variants

Version 5 of the program came with these samples, but they say `HPP v4.x` or `HPP v4.5` inside.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Home Plan Pro (Windows, closed) | the original program |

## Documentation

None found.

## Samples

- 141 files on [DiscMaster](https://discmaster.textfiles.com/search?format=homePlanPro5Plan), most of them copies of the same examples

## Original software

- Home Plan Pro 5, on [several discs at DiscMaster](https://discmaster.textfiles.com/search?format=homePlanPro5Plan)

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from seven different samples with 2,599 objects. All of them were read, and the pictures look right. The program was not run or taken apart.

Numbers are little-endian i32. A text has its length in the byte before it. The file is a row of records of 323 bytes. The first is the header, and each of the others is an object. There is no list of layers and nothing at the end.

### Object

| Offset | Type | Meaning |
|---|---|---|
| 0 | byte | kind |
| 1 | 4 numbers | x and y, then a second x and y. Y goes down |
| 17 | byte | probably the line width |
| 25 | 4 bytes | not known, 4 as a rule |
| 37 | text | name of the layer, such as `Base Layer` |
| 50 | 4 bytes | colour, not sure |
| 58 | | depends on the kind |

The unit is not written down. Doors and windows of usual sizes fit 32 to an inch.

| Kind | Object | From offset 58 |
|---|---|---|
| 0 | line, between the two points | |
| 1 | dimension between the two points. No text is stored | |
| 2 | circle around the first point | radius, twice |
| 3 | rectangle | 4 corners |
| 5 | text | font at 58, size at 90, angle in tenths of a degree at 94, the text at 102 |
| 6 | door with its swing | hinge, end of the open door, end of the closed door |
| 7 | arc | 3 points, not sure which |
| 9 | outline | up to 10 points. Their number is the last byte, 322 |
| 12 | crossed rectangle or opening, not sure | 4 corners |
| 13 | window | 4 corners |
| 14 | ready-made figure | two numbers that say which, scale in percent across and down, angle in degrees |

All points from offset 58 on count from the first point of the object. The figures themselves are in the program, not in the drawing.

The texts `PrintScale`, `CurrentDate` and `CurrentTime` stand in the samples where a plan would have those things. The program probably fills them in.

## Open questions and notes

- Kinds 4, 8, 10 and 11 were not in the samples
- Where the colour and the line style are, as nearly all objects are black
- Pictures of the figures

## Sources

- <https://discmaster.textfiles.com/search?format=homePlanPro5Plan>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `homePlanPro5Plan`
