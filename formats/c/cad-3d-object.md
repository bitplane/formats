---
id: cad-3d-object
name: "CAD-3D object file"
also_known_as: ["Cyber Studio CAD-3D", "Stereo CAD-3D 2.0"]
kinds: ["3D model or scene"]
extensions: ["3d2", "3d"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Tom Hudson", "Antic Software"]
first_released: ""
date_basis: "no source"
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

3D models from CAD-3D, a modeller for the Atari ST by Tom Hudson, sold by Antic Software. A model is up to 40 objects made of coloured triangles, with three lights.

## How to recognise it

Version 2.0 begins with `3D 02`. The extension is `.3d2`.

Other 3D programs use `.3d` and `.3d2` too, so check the first two bytes. In 11 of 43 samples they were something else.

## Versions and variants

- Version 1, `.3d`, has Motorola's fast floating point for the coordinates. No file of it was looked at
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

## Open questions and notes

- Version 1 of the format

## Sources

- <https://paulbourke.net/dataformats/3d2/>
- <https://discmaster.textfiles.com/search?format=cyberStudioCAD3D>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `cyberStudioCAD3D`
