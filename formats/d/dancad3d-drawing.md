---
id: dancad3d-drawing
name: "DANCAD3D drawing"
also_known_as: []
kinds: ["vector", "3D model or scene"]
extensions: ["2d", "3d", "3de", "asc"]
mime_types: []
platforms: ["DOS"]
developers: ["Daniel H. Hudgins"]
first_released: ""
date_basis: "no source; the samples say copyright 1987 and 1990, and version 2.5G says copyright 1986-1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# DANCAD3D drawing

Drawings from DANCAD3D, a 3D wireframe drawing program for DOS that could also run cutting machines through DANCAM. Everything is saved as straight lines, also circles and letters.

## How to recognise it

- `.asc`: text, with the word `ENTER` on the first line
- `.2d`: no mark. The first 6 bytes are a number n, and the size is 6 + 30n
- `.3d` and `.3de`: no mark. Either the first two bytes are n and the size is 128 + 40n, or the first 6 bytes are n and the size is 6 + 42n

## Versions and variants

| Kind | Ending | What it is |
|---|---|---|
| ASCII | `.asc` | text, also a macro that the program can run |
| 3D-Quick | `.3d` | the usual kind in version 2.5 |
| Real-3D | `.3d` | the kind of the older versions. Version 2.5 can still write it |
| element set | `.3de` | one 3D-Quick file for each element, and one file with their centres |
| 2D-Real | `.2d` | the drawing flattened, as it was seen on the screen |

## What opens it

DANCAD3D, DANCAM and DANPLOT. No open reader was found.

## Documentation

- `DANCAD3D.DOC`, page 58, describes the text file, and page 23 what each kind is for

## Samples

- `DEMO1A.ASC` and others, `DEMO3A.2D`, `DEMO3B.2D` and `HOOKUP1.2D` in the DANCAD3D archives on DiscMaster, such as [ShareWare Heaven](https://discmaster.textfiles.com/browse/4558/), `dancad_3.zip` and `dancad_5.zip`

## Original software

- DANCAD3D, shareware, in the same archives

## Related formats

- The program can write DXF, by plotting to a file: a flat picture of single lines, without layers or colours

## Technical specification

The text file is from the manual, and the 2D file was first worked out from three samples with 7,592 lines. The rest comes from test drawings with known contents, made in version 2.5G. Ten drawings with 484 lines, and an empty one, were saved as 3D-Quick, Real-3D and text. All three agree line by line, and so do the element sets of three of them. The drawings look as in the program's own pictures.

Every drawing is a list of straight lines. Circles, arcs, letters and dimensions are saved as short lines, and nothing tells which lines belong together, except for the elements.

**Axes:** x points right, y points **down** and z points towards the viewer. This is so in all the files, the text too. For an ordinary system with y up, change the sign of y. Files plotted by the program have y up.

Numbers in the binary files are 6-byte reals of Turbo Pascal: the exponent plus 129 in the first byte, or 0 for the number 0, then 5 bytes with the low byte first, with the sign in the top bit.

### Attributes

Each line has four, one byte each:

| Attribute | Meaning |
|---|---|
| colour | -127 to 127 as a signed byte. 1 blue, 2 green, 3 cyan, 4 red, 5 magenta on an EGA screen. 0 isn't drawn |
| width | 0 to 255 |
| end shape | 0 equal, 1 tall, 2 wide, 3 right, 4 left. 16 more for a round pen, else it is square |
| style | 0 solid, 1 dotted, 2 dashed, 3 dots and dashes, plus 8 times the spacing, 0 to 31 |

The names are the ones in the program's menu.

### 3D-Quick, `.3d` and each numbered `.3de`

It is in columns, not line after line. n is the number of lines.

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | u16 n, low byte first |
| 2 | 126 | leftovers from the program's memory, not needed |
| 128 | 6n | x of all starts |
| then | 6n each | y of all starts, z of all starts, x, y and z of all ends |
| 128 + 36n | n each | all colours, all widths, all end shapes, all styles |

The size is 128 + 40n. The leftovers can hold file names and bits of text from the session, so clear these 126 bytes before publishing such a file.

### Real-3D, `.3d`

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | n, as a real |
| 6 | 36n | for each line, x, y and z of the start, x, y and z of the end |
| 6 + 36n | 6n | for each line, the four attributes and two bytes that aren't used |

The size is 6 + 42n.

**Telling the two apart.** Test the size both ways. Both can't fit: the first byte of a real gives the size of the number, so a count that would suit one kind is always wrong for the other. This was worked out for every possible count. If neither fits, the file is damaged or is something else.

### Element set, `.3de`

`NAME001.3DE`, `NAME002.3DE` and so on are 3D-Quick files with one element each. `NAMESET.3DE` has three reals for each element: x, y and z of the centre that it turns about. It has no count, and its size is 18 for each element. The name is cut or filled up with zeros to five characters, so `TEXT` gives `TEXT0001.3DE` and `TEXT0SET.3DE`.

The lines of an element are where they belong, so a reader can draw them without the centres. A 3D-Quick, Real-3D or text file of the whole drawing doesn't say which line is in which element.

### Text, `.asc`

After the line with `ENTER`, each line of text is one line of the drawing, with ten numbers: x, y and z of the start, x, y and z of the end, colour, width, end shape and style. The colour is written without a sign, so -6 is 250. Ten zeros end the drawing.

This is also the `ENTER` command of the program's macros. Version 2.5 writes more macro commands after the ten zeros, which put back the centre of the last element. They aren't part of the drawing.

### 2D-Real, `.2d`

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | n, as a real |
| 6 | 24n | for each line, x and y of the start, x and y of the end |
| 6 + 24n | 6n | for each line, the four attributes and two bytes that aren't used. These were 0, or the same in the whole file, probably leftovers |

The size is 6 + 30n. The file is a picture of the drawing as it was seen, with turning and perspective already worked out.

**The unit is uncertain.** The numbers are multiplied by the scale of the view when the file is saved. At a scale of 240 they are in 1/240 inch, and at 1 they are in the units of the drawing. The file doesn't say which. The samples have both.

### From 3D to 2D

This was checked with seven views. The program turns about z by a, then y by b, then x by c:

- x' = x cos a + y sin a, y' = y cos a - x sin a
- x' = x cos b + z sin b, z' = z cos b - x sin b
- y' = y cos c - z sin c, z' = y sin c + z cos c

With perspective from a distance d, x and y are multiplied by |d| / (|d| - z). Then the shift is added, and all of it is multiplied by the scale.

### Animation

It isn't in the drawings. A macro turns or moves the elements, and the program saves each step as a picture: `NAME.1`, `NAME.2` and so on. On an EGA screen these are 28,000 bytes, 640 by 350 dots with one bit each, and no head.

## Open questions and notes

- Only files written by version 2.5G, and three 2D samples from an unknown version, were read. Real-3D files from the older versions themselves weren't found.
- The meaning of the four attributes, and that the older versions wrote Real-3D, was seen in the program and isn't visible in the files alone.
- Pictures from other screens than EGA, and the program's fonts, weren't looked at.

## Sources

- `DANCAD3D.DOC` in the archives above
- The binary files: worked out for this page from samples and test drawings, December 2026
