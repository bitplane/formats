---
id: easy-draft-drawing
name: "Easy Draft drawing"
also_known_as: ["EDRAFT", "EDRAFTM"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: the files of version 1.4 are from December 1992 to February 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "developer"]
---

# Easy Draft drawing

Drawings from Easy Draft, a small shareware drafting program for DOS, used for house plans, decks and framing. Every line is saved as a direction and a length from the end of the one before.

## How to recognise it

Files are called `DW1`, `DW2` and so on, objects `OBJ1`, `OBJ2` and so on, both without an extension. They are text with one value on each line. The second line of a drawing, and the first of an object, is `FT.` or `IN.`.

## Versions and variants

All samples that were read come with the same version. Its manual says 2.6 and its title screen 2.8.

## What opens it

Easy Draft. No open reader was found.

## Documentation

The program's `EDRAFT.DOC` explains how to draw, not the files.

## Samples

- 8 drawings, 41 objects and 45 characters in `cad109.zip` of [CAD Tools](https://discmaster.textfiles.com/browse/6432/) on DiscMaster
- Five drawings, `DW1` to `DW5`, and more than 20 objects in the package of [Easy Draft 1.4](https://archive.org/details/EDRAFT14_ZIP). Known from the list of the archive; they were not opened

## Original software

- Easy Draft 2.6 or 2.8, a freeware version, in the same archive
- [Easy Draft 1.4](https://archive.org/details/EDRAFT14_ZIP) (1993), archive.org

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples and from 17 drawings that were made in the program for this page, with known contents. All of them split into whole items. Drawn from the file alone, all of sample 5 lies within 3 dots of the program's own picture of it. Lines in the 17 drawings end on whole dots of the screen, as they were clicked. The program was not taken apart.

Text with CR LF line ends. Numbers have a space before and after, as BASIC writes them, and can look like `5.2E-02`. Lengths are decimal feet, or inches with `IN.`, in single precision. x runs to the right and y down.

### Files

| File | Contents |
|---|---|
| `DRAW.DAT` | list of drawings: name, then number |
| `OBJL.DAT` | list of objects: name, then the file |
| `DW…` | a drawing |
| `OBJ…` | an object, such as a door or a sink: the unit, then items |
| `TX….DAT` | the shape of one character, in the same way |

### Drawing

1. the distance across the screen, 640 dots, in the unit. It is 40 feet in a new drawing
2. the unit
3. number of entries in the next list. The first is the drawing itself, the others are its objects
4. for each entry five lines: x and y on the screen, 1 if the object is hidden or else 0, the distance from the start of the drawing, and the name. The name of the first is empty
5. the items, to the end of the file. There is no end mark

An object's place is its distance from the start of the drawing, in the direction that the two screen points give. The screen points alone don't work, as they can come from another zoom. A hidden object keeps its items. Turning an object changes the direction of each of its items, and a copy is an object of its own with the same name.

### Items

Each has four values: direction, length, colour and type. Directions are degrees clockwise from straight up, so 90 is to the right. Each item starts where the one before ended.

**Direction and length aren't exact.** The program works them out with a formula of its own. For a step of dx and dy, l is the longer and s the shorter of the two without their signs, and t = s / l:

- angle from the nearest axis, in degrees: t × (45 + 14 × min(t, 1 − t))
- length: l + s² / (2.5 × l)

So a step of 4 by 3 feet is saved as 4.9 at 126.375 degrees, and not as 5 at 126.87. Only level and upright lines are right as they stand. A reader has to turn the formula round, or lines are up to 2 % off and all that follows them is out of place. With r as the angle from the nearest axis, 0 to 45:

- t = (√(2025 + 56 r) − 45) / 28 if r is 26 or less, and else (59 − √(3481 − 56 r)) / 28
- l = length / (1 + t² / 2.5), and s = l × t

The distance of an object in the list is worked out in the same way, and is right to about half a percent.

| Type | Meaning |
|---|---|
| 0 | first item of the drawing or of the next object in the list |
| 1 | line, or a move without drawing if the colour is 0 |
| 2 | full circle round the point where the pen is. The length is the radius, as it stands. **Then the pen moves by this item**, to the edge of the circle |
| 3, 4 | start and end of an arc, as two directions. The centre is where the pen is before type 3, and the length of type 3 is the radius. It runs counter-clockwise. **The pen moves by both items**, one after the other |
| 6 | end of an object. The pen goes back to where the drawing itself had stopped, and then moves by this item, 1 to the right |
| 7 | fill from this point, with its colour. The length is 0, except in 4 of the 64 in the samples |
| 9, 10, 11, 12 | wall or board of 4½, 6½, 1½ and 3½ inches: two parallel lines, closed at both ends. The item is one of them, and the other is on its right, seen in the direction in which it was drawn |

Colours 1 to 15 are the usual ones of EGA. 16 to 30 are the same as dotted lines. An erased line stays in the file with colour 0, so it can't be told from a move. Text is saved as lines, so its words are lost. There are no dimensions; people draw them with lines and text.

## Open questions and notes

- Types 5 and 8 are in no sample, and the program wasn't seen to write them
- A fill runs up to lines of some colour. Which one the program takes when it draws the file again isn't known
- At each redraw the program rounds the end of every item to a whole dot and goes on from there. So its own picture of a long drawing can be some dots off from the file
- How the program scales an object file in inches

## Sources

- Layout: worked out for this page from the samples on DiscMaster and from drawings made in the program, December 2026
- Date, as a limit: [Easy Draft 1.4](https://archive.org/details/EDRAFT14_ZIP), by the dates in its list of files
