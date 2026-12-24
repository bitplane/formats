---
id: bobcad-cam-drawing
name: "BobCAD-CAM drawing"
also_known_as: []
kinds: ["vector", "3D model or scene"]
extensions: ["cad"]
mime_types: []
platforms: ["Windows"]
developers: ["BobCAD-CAM"]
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
needs: ["date"]
---

# BobCAD-CAM drawing

Drawings of BobCAD-CAM, a program for Windows that draws parts and makes the code for milling machines and lathes. A drawing has points, lines, arcs, flat faces, text and dimensions, all in 3D, on layers with names. Paths for the tool are ordinary lines and arcs on a layer of their own in the samples.

## How to recognise it

The file begins with `LSNAH-Magic Ver 2.5 ` or `LSNAH-Magic Ver 2.0 `, with a space at the end.

`.cad` is used by many other programs.

## Versions and variants

2.0 and 2.5 are the numbers in the file, not those of the program. The samples come with one version of the program, with a copyright of 1997. In the installer the last letter of the extension is replaced, as in `slider.ca_`, and the files are packed.

## What opens it

No open reader was found. BobCAD-CAM (closed) is the original program.

## Documentation

None found.

## Samples

- 18 drawings, part of about 50 in [`bobcadcm`](https://discmaster.textfiles.com/browse/36795/Pc%20Users%20extra%2010%20julio%201998.iso/pshare/aplics16/bobcadcm): 9 of them in `samples` and `caddraw`, the others are tools beside the program

## Original software

- BobCAD-CAM for evaluation, in the same folder

## Related formats

- The program also came with a sample in [IGES](../i/iges.md)

## Technical specification

Worked out from the samples. All were read to the last byte, 35,961 objects, and the number of objects in the head is right in each. Ten were drawn and look right. The program was not run or taken apart.

Numbers are little-endian. Lengths are in millimetres, and angles in radians.

### Head

| 2.0 | 2.5 | Type | Meaning |
|---|---|---|---|
| 0 | 0 | 20 bytes | signature |
| 21 | 21 | u32 | number of objects |
| 63 | 249 | u16, u16 | size of the small picture, 128 by 96 |
| 67 | 253 | 1,536 bytes | small picture, one bit for each point |

In 2.5, 72 more bytes follow. Then in both:

| Type | Meaning |
|---|---|
| u16, in 2.5 u32 | 5 |
| u16 | number of layers |
| 34 bytes each | layers: 32 bytes of name, then the number as i16. Numbers go down from -1 |
| u16, in 2.5 u32 | 6 |
| 16 f64 | matrix of a view, 4 by 4 |
| 5 f64 | 0, 0, 0, 1, 1 |
| 5 bytes | not known |

Then come the objects. After the last one is one more record of a line, with leftovers in it, that doesn't count. The file ends with 140 bytes in 2.0 and 145 in 2.5, probably another view.

### Objects

They begin with the same 21 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 0 | i8 | kind. Negative for some lines in one file, which are probably deleted |
| 1 | u16 | 2 in version 2.0, 4 in 2.5 |
| 3 | u32 | number, not always unique |
| 7 | 3 bytes | red, green, blue |
| 13 | i16 | layer |

Some layers that are used have no name in the head, such as 0, 5 and 1002.

| Kind | Length | Data from 21 |
|---|---|---|
| 1 point | 45 | 3 f64: x, y, z |
| 2 line | 71, in 2.5 72 | 2 bytes, then x, y, z of both ends as f64 |
| 3 arc | 87 | 2 bytes, then 8 f64: centre, radius, start, end, tilt a, tilt b |
| 4 linear dimension | 143 | f32, see below |
| 5, 6 diameter, radius | 143, 135 | f32. 5 was seen once and 6 three times. The value is the twelfth number in 5 and the ninth in 6 |
| 7 text | 90 | f32: height, x, y, z, three angles. The text is at 49, up to a zero |
| 8 face | 97 and the corners | see below |

**Arcs** go counterclockwise from start to end. Make the arc flat around 0, 0, turn it around x by tilt a, then around y by tilt b, then move it to the centre. The order was tested by comparing the ends of arcs with the ends of lines.

**Faces** are flat and have three or four corners:

| Offset | Type | Meaning |
|---|---|---|
| 21 | 3 f64 | x, y, z |
| 45 | f64 | 1 in most, 6.75 in 78. Not a scale |
| 53 | 3 f64 | angles a, b, c |
| 77 | 3 f32 | half the size of the face in x, y and z |
| 89 | u16 | number of corners |
| 91 | u16 | bytes of corners |
| 93 | u32 | 0 |
| 97 | f64 | x and y of each corner |

Turn the corners around z by a, then around x by b, then around y by c, and move them by x, y, z. In two samples the size that comes out agrees with the stored one for all 4,148 faces. In a third the stored sizes have y and z exchanged, but 99.8% of the corners meet those of other faces.

**Linear dimensions** are height of the text, angle, x and y of the two points, x and y of the text, 4, 1.2, the value, and more. In all 98 the value is the distance between the points along the angle. The value is kept in millimetres too, also in drawings made in inches.

## Open questions and notes

- The two bytes at 21 of lines and arcs: 1 or 255, which may be the direction, and 1 or 3
- The rest of the dimensions, among it a second place in space for the text or the arrow, and three angles
- Curves of other kinds. The samples have none

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
