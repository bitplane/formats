---
id: cad-3d-object
name: "CAD-3D object file"
also_known_as: ["Cyber Studio CAD-3D", "Stereo CAD-3D 2.0"]
kinds: ["3D model or scene"]
extensions: ["3d2", "3d"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Tom Hudson", "Antic Software"]
first_released: "<=1986"
date_basis: "sourced limit: an advertisement for the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cyberStudioCAD3D"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# CAD-3D object file

3D models from CAD-3D, a modeller for the Atari ST by Tom Hudson, sold by Antic Software. A model is up to 40 objects made of coloured triangles (20 in version 1), with three lights.

## How to recognise it

Version 2.0 begins with `3D 02`. The extension is `.3d2`.

Version 1.0 begins with `3D 3D`, which is `==` as text. The extension is `.3d`.

Other 3D programs use `.3d` and `.3d2` too, so check the first two bytes. In 11 of 43 samples they were something else.

## Versions and variants

- Version 1, `.3d`, has Motorola's fast floating point for the coordinates, and places for the lights by name
- Version 2, `.3d2`, has whole numbers

## What opens it

No open reader was looked for beyond the converters below.

| Program | What it does |
|---|---|
| CAD-3D 2.0 (Atari ST, closed) | the original program |
| `cyb2ray` (closed or unknown) | came with samples; by its name it converts them for a ray tracer |

## Documentation

- [Description of the format](https://paulbourke.net/dataformats/3d2/) by Tom Hudson, from the developers' disk of CAD-3D 2.0, on Paul Bourke's site

## Samples

- 113 files on [DiscMaster](https://discmaster.textfiles.com/search?format=cyberStudioCAD3D), some of them from other programs

## Original software

- CAD-3D 2.02, on [DiscMaster](https://discmaster.textfiles.com/browse/22199), as `CAD3D202.ARJ`

## Related formats

- CAD-3D also has small files with the outline for a turned or a pulled object. They are in the same description

## Technical specification

### Version 2

This is a summary of the maker's description, checked on 32 samples. All of them read to the last byte, every triangle uses points that exist, and the pictures look right.

Numbers are 16 bits, high byte first. The header has 256 bytes.

| Offset | Content |
|---|---|
| 0 | `3D 02` |
| 2 | number of objects. The description says 1 to 40; one sample has 64 |
| 4 | three lights, 1 when on |
| 10 | their brightness, 0 to 7 |
| 16 | brightness of the light from all sides, 0 to 7 |
| 18 | z of the three lights, then the three y, then the three x, from -50 to 50. Some samples go to 65 |
| 36 | 16 colours, as the Atari ST has them: `0RGB`, each 0 to 7 |
| 68 | for each colour, the first colour of its group |
| 100 | kind of palette: 0 seven shades, 1 fourteen, 2 own |
| 102, 104 | colours for wires and outlines |

An object follows the one before it:

| Size | Content |
|---|---|
| 9 bytes | name, up to 8 letters and a zero |
| 2 | number of points |
| 6 each | x, y, z in hundredths, from -4500 to 4500 |
| 2 | number of triangles |
| 8 each | three point numbers from 0, a byte for the sides, a byte for the colour |

In the byte for the sides, bit 2 is the side from the first point to the second, bit 1 from the second to the third, and bit 0 from the third to the first. A side with 0 isn't drawn when only edges are shown. Between triangles that lie in one plane it is mostly 0, as it should be.

The points go anticlockwise as seen from outside. Y points up in the top view, so the height is z.

The colour of a triangle names a group of colours, from dark to light, and the program takes one of the group by the light that falls on the triangle.

### Version 1

The maker's description says little about it. This was worked out from 35 drawings made for the purpose in CAD-3D 1.0, where one thing was changed at a time, and checked on four found ones. All of them read to the last byte.

| Offset | Content |
|---|---|
| 0 | `3D 3D` |
| 2 | number of objects, 1 to 20 |
| 4 | lights A, B and C, 1 when on |
| 10 | their brightness, 0 to 7 |
| 16 | their height: 0 top, 1 middle, 2 bottom |
| 22 | their depth: 0 front, 1 middle, 2 back |
| 28 | their side: 0 left, 1 middle, 2 right |
| 34 | the objects |

An object:

| Size | Content |
|---|---|
| 9 bytes | name, up to 8 letters and a zero. After the zero there can be leftovers |
| 2 | number of points |
| 4 each | x of all points, then y of all points, then z of all points |
| 2 | number of triangles |
| 8 each | as in version 2 |

As the name has 9 bytes, an object can start at an odd offset.

A coordinate has three bytes of fraction, then a byte with the sign in bit 7 and the exponent plus 64 in the rest. The value is fraction / 2^24 × 2^(exponent - 64), and zero is four zero bytes. So 11.2 is `B3 33 33 44`. The space goes from -45 to 45, but objects can be dragged past that, and are saved so.

Colours 1 to 7 are the shades of the first colour and 8 to 14 those of the second. It is the brightest shade that the face can get. Which two colours they are isn't in the file; the program starts with red and blue. The light from all sides and the camera aren't there either.

If no side of any triangle of an object is shown, the program gives them all to it when it opens the file, and saves it so. An object where only some triangles have none keeps them.

The program opens files with triangles that don't close, such as a flat drawing made of thin strips.

Three of the four found files have bytes `1A` after the last object, up to a multiple of 128, and the fourth has 18 of them. They are probably from sending the files by modem.

Shade s of the first colour is s × `100` in the computer's own colours and that of the second is s × `001`, with the red and blue that the program starts with.

When a file is opened, the camera stands at the right, on the side of +x, and looks at the middle with z up and y to the right. At zoom 200 and perspective 350, a point is at y × k and z × k dots from the middle of the window, with k = 1400 / (450 - x). That was measured on 34 screens, and is right to a dot or two. Triangles are painted from the furthest to the nearest, each as a whole, so a thin one just in front of a big one can be hidden. 3 units between them was enough in nearly all cases.

A solid that was joined or cut has no record of its parts, only its faces keep the colours of the objects that they came from. The program moves one object by 0.005 in each direction before a join, and rounds the result to hundredths. So a cut solid can have very thin faces, and sides that don't quite meet.

### Animations of version 1

The program also saves a list of pictures, with no fixed extension. It is the finished triangles on the screen and not the model. This was checked on five files.

| Offset | Content |
|---|---|
| 0 | screen: 0 for 320 × 200 in colour, 2 for black and white |
| 2 | drawn as: 0 wires, 1 hidden lines, 2 solid, 3 solid with outlines |
| 4 | 16 colours, `0RGB` |
| 36 | the pictures. Each is a zero byte and then its triangles. `FF` ends the file |

A triangle is a byte 3, a byte with the sides in the upper half and the colour in the lower one, and x and y of four corners, where the last is the first again. If it isn't drawn as wires, the smallest and the largest y come before the corners. The colour is a place in the list of 16. With hidden lines it's 0 and the lines are white. In black and white it's how dark the pattern is, from 1 to 14, and wires have 1.

## Open questions and notes

- How the program works out the light

## Sources

- Date, as a limit: [STart, issue 1, 1986](https://archive.org/details/STart-Magazine-Issue-01), which has an advertisement for CAD-3D. It also says that Tom Hudson was still completing the program
- <https://paulbourke.net/dataformats/3d2/>
- <https://discmaster.textfiles.com/search?format=cyberStudioCAD3D>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `cyberStudioCAD3D`
