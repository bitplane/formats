---
id: easy-draft-drawing
name: "Easy Draft drawing"
also_known_as: ["EDRAFT", "EDRAFTM"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer"]
---

# Easy Draft drawing

Drawings from Easy Draft, a small shareware drafting program for DOS, used for house plans, decks and framing. Every line is saved as a direction and a length from the end of the one before.

## How to recognise it

Files are called `DW1`, `DW2` and so on, objects `OBJ1`, `OBJ2` and so on, both without an extension. They are text with one value on each line. The second line of a drawing, and the first of an object, is `FT.` or `IN.`.

## Versions and variants

All samples come with version 2.6.

## What opens it

Easy Draft. No open reader was found.

## Documentation

The program's `EDRAFT.DOC` explains how to draw, not the files.

## Samples

- 8 drawings, 41 objects and 45 characters in `cad109.zip` of [CAD Tools](https://discmaster.textfiles.com/browse/6432/) on DiscMaster

## Original software

- Easy Draft 2.6 in the same archive

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the samples. All 8 drawings, 41 objects and 45 characters split into whole items, and the pictures look right, apart from parts of the drawings 5 and 6 (see the open questions). The program was not run or taken apart.

Text with CR LF line ends. Numbers have a space before and after, as BASIC writes them, and can look like `5.2E-02`.

### Files

| File | Contents |
|---|---|
| `DRAW.DAT` | list of drawings: name, then number |
| `OBJL.DAT` | list of objects: the file, then the name |
| `DW…` | a drawing |
| `OBJ…` | an object, such as a door or a sink: the unit, then items |
| `TX….DAT` | the shape of one character, in the same way |

### Drawing

1. the distance across the screen, in the unit
2. the unit
3. number of entries in the next list. The first is the drawing itself, the others are its objects
4. for each entry five lines: x and y on the screen, the turn (0 in all samples), the distance from the start of the drawing, and the name. The name of the first is empty
5. the items, to the end of the file

An object's place is its distance from the start of the drawing, in the direction that the two screen points give. The screen points alone don't work, as they can come from another zoom.

### Items

Each has four values: direction, length, colour and type. Directions are degrees clockwise from straight up, so 90 is to the right.

| Type | Meaning |
|---|---|
| 0 | first item of the drawing or of the next object in the list |
| 1 | line, or a move without drawing if the colour is 0 |
| 2 | full circle round the current point. The length is the radius |
| 3, 4 | start and end of an arc round the current point, as two directions. It runs counter-clockwise |
| 6 | end of an object. The pen goes back to where the drawing itself had stopped, and then moves by this item, 1 to the right |
| 7 | fill from this point. The length is 0 |
| 8 to 12 | wall or board, two parallel lines. The type seems to choose the distance between them |

Colours 1 to 15 are solid lines and 16 to 30 dotted ones, as the manual says. Text is saved as lines, so its words are lost. Dimensions are lines and text too.

## Open questions and notes

- The distance for each type from 8 to 12. The manual says that the user can choose it
- In drawings 5 and 6, some doors, windows and counters that were drawn after the objects don't sit in their places

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
