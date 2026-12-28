---
id: mac3d-drawing
name: "Mac3D drawing"
also_known_as: []
kinds: ["3D model or scene", "vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Challenger Software"]
first_released: "<=1985"
date_basis: "sourced limit: an advertisement in Macworld, November 1985"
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

# Mac3D drawing

Drawings from Mac3D, a Macintosh program for drawing solids and flat shapes in space.

## How to recognise it

- Begins with the text `EDTA`, then u16 100 and u16 2.
- Ends with u16 42.
- Macintosh type `MDOC`, creator `MC3D`.

## Versions and variants

Only this one was seen. The help file with the samples is for version 2.1.

## What opens it

| Program | What it does |
|---|---|
| Mac3D (Macintosh) | makes and opens them |

No open reader was found.

## Documentation

None found for the format. The help file with the program describes what a drawing can hold: also dimension lines, a scale and unit, six lights and a camera.

## Samples

- 11 drawings with the program on [a disc of Macintosh programs](https://discmaster.textfiles.com/browse/41919)
- The drawings `Armored Cruiser`, `Pipe`, `Spaceship` and `Spaceship II` in `Tasty Drive/Applications/Drawing Programs/Mac3D Folder` of [Old Mac Stuff](https://archive.org/details/old-mac-stuff-se-30)

## Original software

- Mac3D is on the same disc.
- Mac3D of July 1986 in the same folder of [Old Mac Stuff](https://archive.org/details/old-mac-stuff-se-30). It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

Worked out from the 11 drawings. All are read from byte 0x3A6 to the last byte. Ten have objects and one has only a pasted picture. Nine were drawn and look right. In all the solids the edges of every face close, and nearly all edges belong to two faces.

High byte first. Places are i32 with 16 bits after the point, y up. Nothing is aligned.

The first 0x3A6 bytes are settings that weren't worked out; they also contain leftovers from memory. Then come u16 number of objects, one byte, and the objects.

### Objects

| Bytes | Contents |
|---|---|
| 1 | kind: 1 line or arc, 2 outline, 3 solid, 16 group |
| 24 | two opposite corners, x, y, z each |
| 8 | box on the screen: i16 top, left, bottom, right |
| 2 | i16 number of a pattern or colour; if it is negative, a colour follows after the next 2 bytes |
| 2 | probably line and fill |
| 6 | the colour as three u16, only if the number is negative |
| 4 | 1 in most objects |
| 4 | u32 count of points, or of objects in a group |

A group has one byte more, then its objects. Other objects have their points, x, y, z each, and then:

- u16 number of edges, and a u16: 256 if all edges are straight, else 1.
- The edges. If all are straight, an edge is two i16, the numbers of its points from 1; a minus sign was seen where an outline ends. Otherwise each begins with a byte: 1 straight, 2 arc.
- For an arc, after the points: 3 radii and the sweep in degrees, all with 16 bits after the point, 4 bytes, and a matrix of 4 by 4 numbers. The third point of the object is the middle. For a quarter the arc runs from the first point to the second, as an ellipse.
- For a solid, u16 number of faces. A face has u16 brightness (0, 86, or 1,000 to 2,000 in the samples), u16 count, and the numbers of its edges from 1.
- For a line or arc, 14 bytes, probably for arrowheads.

### Flat things

After the objects comes u16 count of things that lie flat over the view, such as notes, then one u16. Each has a byte for the kind and a box of four f32 in points on the page: top, left, bottom, right.

- 8 is a text, with its font's number and size, and ends with u16 length and the text. Lines are parted by 13.
- 9 is a pasted picture: a PICT, with its length before it.

Last come u16 length and the Macintosh's print settings, 120 bytes or none, and u16 42.

## Open questions and notes

- The settings, probably with the scale, the lights and the camera. Dimension lines weren't seen in the samples.
- What the brightness of a face is measured in.
- Other kinds of flat things. The numbers 8 and 9 suggest that there are at least seven more.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/browse/41919)
- [Macworld, November 1985: advertisement of Challenger](https://archive.org/details/MacWorld_8511_November_1985)
- [Old Mac Stuff: list of files](https://archive.org/details/old-mac-stuff-se-30)
