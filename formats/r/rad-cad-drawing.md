---
id: rad-cad-drawing
name: "Rad CAD drawing"
also_known_as: []
kinds: ["vector", "3D model or scene"]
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

There is no fixed start. The first two numbers are the size of the screen less one, so files made on a VGA screen begin with `7F 02 DF 01`. Many game pictures begin with the same four bytes. A real drawing can be told by its third number, 1 to a few dozen, and by objects that can be read one after another up to that number. Nearly always they end exactly at the end of the file.

## Versions and variants

Only files from revision 1.01 (1990) are known.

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

This was worked out from the 7 files on DiscMaster and the manual, and then checked with 26 test drawings with known contents, made in the program. All 33 can be read object by object. The test drawings were drawn from the file and laid over the program's own pictures of them. In all 26 the lines agree to within one dot, except for 5 dots in one of them.

Numbers have the low byte first. Coordinates are 4-byte floats in dots of the screen, from its top left corner. x points right and y down.

| Offset | Meaning |
|---|---|
| 0 | u16 width of the screen less 1 |
| 2 | u16 height of the screen less 1 |
| 4 | u16 number of objects, not counting second states |
| 6 | the objects |

The size is 639 by 479 for VGA, 639 by 349 for EGA and 639 by 199 for CGA.

**Stop at the number of objects.** One of the 7 files has a 13th object and says 12. The program shows 12 and writes 12 when it saves the file again. Where the extra one comes from isn't known.

An object has 74 bytes, then its points:

| Offset | Meaning |
|---|---|
| 0 | u16 kind: 0 one point or a group of points, 1 line, 2 open or closed polygon, 3 3D shape |
| 2 | u16 last change: 0 none, 1 moved, 2 turned about X, 3 about Y, 4 about Z, 6 scaled, 7 spun. 5 was never seen |
| 4 | u16 number of points |
| 6 | u16 for a 3D shape, points in one copy of the outline; else 0 |
| 8 | u16 left, top, right and bottom of its box, cut off to whole numbers. A level or upright line has 2 more on each side of it, and a single point has 2 more all round |
| 16 | x, y, z, w of its centre; w is often junk |
| 32 | four u16 and eight floats, for the axis of a 3D shape, see below. In other objects all are 0 but the last float, which is 1 |
| 72 | u16 1 if a second state follows |
| 74 | the points, each x, y, z, w, with w always 1 |

A closed polygon repeats its first point. Circles, boxes and freehand lines are polygons too, and nothing tells them apart. A copied object has 0 for its last change.

The view is straight on: x and y are the place on the screen, and z isn't used. z is 0 until an object is turned about X or Y, or spun.

### 3D shapes

A 3D shape is a net. Its points are the outline, repeated at each step around the axis, and the first copy is the outline as it was drawn. Join the points within one copy, and join each point to the same point in the next copy. The last copy joins up with the first. There are 36, 20, 18, 15, 12, 10, 5 or 4 copies, evenly spaced, so the step is 360 degrees divided by their number.

The axis is there twice:

| Offset | Meaning |
|---|---|
| 32 | u16 x1, y1, x2, y2 as they were clicked. After a later change: x and y of the second end, then 0, 0 |
| 40 | floats x, y, z, 0 of the first end, then x, y, z, 1 of the second end |

The axis is right only while the last change is 7. After that the second end goes with the shape, but the first doesn't. It stays behind when the shape is moved. When the shape is turned, it is turned about the corner of the screen and not about the centre that was picked. This looks like a mistake in the program. The points of the shape are right, so the axis isn't needed for drawing.

### The second state

A changed object is followed by a second one with its own 74 bytes and points: the same object before its last change. A shape that was just spun has its flat outline there. **Don't draw the second one.** The first is always the one on the screen. After Undo the two have changed places, so then the second is the later state.

Each object has one second state at most, and a second state never has one itself. The program's Animate command swaps the two of every pair, and has no other data: no list of steps and no speed. So a drawing with movement is a film of two pictures, one with the first of each pair and one with the second. An object that was changed only once while drawing also moves then, until the program's command for removing the second states is used.

### Turning

With the angle a, and dx and dy measured from the centre of turning, an object with z 0 turns like this:

| About | New place |
|---|---|
| X | y = cy + dy cos a, z = -dy sin a |
| Y | x = cx + dx cos a, z = dx sin a |
| Z | x = cx + dx cos a + dy sin a, y = cy - dx sin a + dy cos a |

When a VGA drawing is loaded on an EGA screen, the program multiplies every y by 349/479 and leaves x and z alone, so tilted shapes come out slightly wrong.

There are no colours, line types, layers, texts, units or names.

## Open questions and notes

- What change 5 is. No command of the program wrote it.
- That the program stops at the number of objects, and what each change number stands for, was seen in the program and isn't visible in the files alone.

## Sources

- <https://discmaster.textfiles.com/file/8185/Night%20Owl's%20Shareware%20NOPV%2005%20-%20Night%20Owl%20Publisher%20(PDSI_005)%20(7082)%20(1990).iso/014a/radcad.zip/RADCAD.TXT>
- Samples: DiscMaster, as above
