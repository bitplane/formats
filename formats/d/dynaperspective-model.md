---
id: dynaperspective-model
name: "DynaPerspective model"
also_known_as: []
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "DOS"]
developers: ["Dynaware"]
first_released: "<=1987"
date_basis: "sourced limit: a review of the PC version in August 1987; the Macintosh version came about a year later"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# DynaPerspective model

Buildings and interiors from DynaPerspective, a program for drawing 3D models in perspective.

## How to recognise it

- Begins with the text `PERS_V2.0_(C)_Dynaware.Corp. 3D`.

## Versions and variants

The program was first sold for the PC, by 1987, and came to the Macintosh in 1988. Only Macintosh files with `V2.0` were seen, from version 2.04 of the program.

## What opens it

DynaPerspective itself. No open reader was found.

## Documentation

None found.

## Samples

- 11 files, 9 whole models and one in two parts, with DynaPerspective 2.04 on [a Macintosh collection](https://discmaster.textfiles.com/browse/21171)

## Original software

- DynaPerspective 2.04 is on the same disc.

## Related formats

None recorded yet.

## Technical specification

Worked out from the 11 files. All 10 models were drawn and look right, among them a tower with trees around it that has 11,600 faces. In the 8 small ones every row is read. In the two large ones about 5% of the rows are lists or leftovers that were not worked out.

The first part is text in lines that end with two carriage returns. The second line has four numbers: the bytes of rows in this file, the bytes of rows in the whole model, the number of this part and a fourth number that is 1 in all files, also in the second part of the split model. Then follow settings for views and 29 lines of colours, lines 14 to 42 of the text. A colour is three numbers from 0 to 65,535, very probably hue, saturation and brightness: the first numbers fall on round angles, such as 10,922 for 60 degrees and 21,845 for 120. After more settings there is a line of 240 characters. A model that is too large for a disk is split, and the parts are joined after taking off the text.

The rest is rows of 16 bytes, high byte first: x, y, z as f32 and four bytes of flags. y points up.

| Flags in byte 12 | Meaning |
|---|---|
| 0x20 of 0x60 | first point of an object |
| 0x40 of 0x60 | further point |
| 0x60 of 0x60 | last row of the object |
| 0x80 | probably an edge that isn't drawn |

A face has its points, then a row with a thickness on each side and the distance of its plane from the origin, then the last row with the direction of the plane. Walls are faces with a thickness, such as 38.1 on both sides. The last byte of the last row is probably the number of a colour. For lines, with 0x7C in byte 12, the last row is a point.

In larger models there are also rows that begin with two letters, `h` or `i` each. They make a tree for hiding what is behind: u32 row of the node in front, u32 row of the one behind, 0xFFFFFFFF for none, and u32 row of a face at 12. 3,972 of the 3,974 such rows point to the first row of an object. A reader doesn't need them.

## Open questions and notes

- The settings for views and light, and the rest of the flags.
- Rows with a number and a list of rows, probably faces in the same plane.
- In some faces the points aren't in the plane that is given: 188 of 11,615 in the tower and 71 of 867 in the other large model.
- Which colour a face has. The pictures were drawn without colours.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/browse/21171)
- [Online Today, August 1987: review of the PC version](https://archive.org/details/Online_Today_Vol_06_08_1987_Aug)
- [MacWEEK, 1988: the Macintosh version](https://archive.org/details/mac-week-v-2-n-37)
