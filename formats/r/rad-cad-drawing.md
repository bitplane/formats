---
id: rad-cad-drawing
name: "Rad CAD drawing"
also_known_as: []
kinds: ["vector", "3d"]
extensions: ["cad"]
mime_types: []
platforms: ["DOS"]
developers: ["Matthew Ratcliff (Ratware Softworks)"]
first_released: "1990"
date_basis: "date in the program's manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["radCadDrawing"]
opened_by: "nothing found"
status: researched
needs: []
---

# Rad CAD drawing

Drawings from Rad CAD, a free drawing program for DOS from 1990. It was written for a course in computer graphics. It draws lines and polygons, spins them into 3D wire shapes, and can move objects back and forth between two positions.

## How to recognise it

There is no fixed start. The first two numbers are the size of the screen less one, so files made on a VGA screen begin with `7F 02 DF 01`. Many game pictures begin with the same four bytes. A real drawing can be told by its third number, 1 to a few dozen, and by the fact that its objects end exactly at the end of the file.

## Versions and variants

None known.

## What opens it

No other reader was found.

| Program | What it does |
|---|---|
| Rad CAD | the original program |

## Documentation

- [The program's manual](https://discmaster.textfiles.com/file/8185/Night%20Owl's%20Shareware%20NOPV%2005%20-%20Night%20Owl%20Publisher%20(PDSI_005)%20(7082)%20(1990).iso/014a/radcad.zip/RADCAD.TXT) describes the program and says in words what is stored in a file, but gives no layout

## Samples

- [DiscMaster](https://discmaster.textfiles.com/search?format=radCadDrawing) lists many files, but only the ones that end in `.CAD` are drawings; the rest are false matches. 7 different ones were found, all from the program's own package.

## Original software

- [`radcad.zip` on a Night Owl disc of 1990](https://discmaster.textfiles.com/browse/8185/Night%20Owl's%20Shareware%20NOPV%2005%20-%20Night%20Owl%20Publisher%20(PDSI_005)%20(7082)%20(1990).iso/014a/radcad.zip): the program, its manual and six drawings. The author allows copying.

## Related formats

None known.

## Technical specification

This was worked out from 7 files, with the help of the manual; the program was neither run nor taken apart. All 7 can be read object by object to the last byte. They look as the manual describes them: a dog in a room with a window, a butterfly, a dozen 3D shapes.

Numbers have the low byte first. Coordinates are 4-byte floats in screen points, and y points down.

| Offset | Meaning |
|---|---|
| 0 | u16 width of the screen less 1 |
| 2 | u16 height of the screen less 1 |
| 4 | u16 number of objects, not counting undo copies |
| 6 | the objects |

In one file of the 7 the number of objects is one too low, so it is better to read to the end of the file.

An object has 74 bytes, then its points:

| Offset | Meaning |
|---|---|
| 0 | u16 kind: 1 line, 2 open or closed polygon, 3 3D shape. Single points exist in the program but were not seen |
| 2 | u16 last thing done to it, 0 to 7; 0 is probably nothing, 1 moved, 4 turned |
| 4 | u16 number of points |
| 6 | u16 for a 3D shape, points in one copy of the outline; else 0 |
| 8 | u16 left, top, right and bottom of its box on the screen |
| 16 | x, y, z, w of its centre; w is often junk |
| 32 | 40 bytes, for a 3D shape among them the axis that it was spun around |
| 72 | u16 1 if its undo copy follows |
| 74 | the points, each x, y, z, w, with w always 1 |

A closed polygon repeats its first point.

A 3D shape is a net. Its points are the outline, repeated at each step around the axis. Join the points within one copy, and join each point to the same point in the next copy.

An undo copy is an object like any other, and shows the one before it as it was before the last change. Don't draw it. The program's animation switches between the two, so the pair is also a film of two frames.

There are no colours, layers or texts.

## Open questions and notes

- Which number stands for which change was not worked out in full.
- The manual says that a file from another screen size is scaled when it is loaded.

## Sources

- <https://discmaster.textfiles.com/file/8185/Night%20Owl's%20Shareware%20NOPV%2005%20-%20Night%20Owl%20Publisher%20(PDSI_005)%20(7082)%20(1990).iso/014a/radcad.zip/RADCAD.TXT>
- Samples: DiscMaster, as above
