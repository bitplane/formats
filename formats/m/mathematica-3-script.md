---
id: mathematica-3-script
name: "Mathematica 3-Script (TS)"
also_known_as: ["ThreeScript", "3-Script"]
kinds: ["3D model or scene"]
extensions: ["ts"]
mime_types: []
platforms: []
developers: ["Wolfram Research"]
first_released: "<=1991"
date_basis: "limit: the technical report on the format has the copyright years 1988 to 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software"]
---

# Mathematica 3-Script (TS)

3-Script is a text format that Mathematica used to hand its three-dimensional graphics to other programs, such as renderers. It was made because the usual PostScript output only holds one flat view. The package ThreeScript wrote it. The ending `.ts` is better known for TypeScript source code and for MPEG transport streams.

## How to recognise it

- Plain ASCII text of words and numbers. Mathematica's own files start with the word `boundingbox` and a line `% Graphics3D objects`.
- There is no mark or version number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Mathematica with the package ThreeScript | writes the files; the package came with older versions |
| 3D Object Converter | closed program; lists "Mathematica 3-Script" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wolfram Research's technical report [The 3-Script File Format](https://library.wolfram.com/infocenter/TechNotes/198/3ScriptTechReport.txt), with its [entry in the library](https://library.wolfram.com/infocenter/TechNotes/198).
- Wolfram's [note on the package](https://reference.wolfram.com/language/Compatibility/tutorial/Graphics/ThreeScript.html) for users of newer versions.

## Samples

- John Burkardt's [TS files](https://people.math.sc.edu/burkardt/data/ts/ts.html): four small examples.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Commands, numbers and names are separated by blanks or line ends. The arguments of a command go on until the next command. Numbers are written as in C, with or without an exponent.

**Commands for objects**

| Command | Meaning |
|---|---|
| `polygon x1 y1 z1 x2 y2 z2 …` | a polygon with any number of corners |
| `line x1 y1 z1 x2 y2 z2 …` | a line through the points |
| `point x y z` | a point |
| `mesh m n z11 z12 … z21 … zmn` | a surface over a grid of m × n heights, row after row |
| `colormesh m n z11 … zmn r11 g11 b11 …` | the same, followed by a colour for each of the (m − 1) × (n − 1) fields |
| `color r g b` | colour of all objects that follow, each part from 0 to 1 |

Points have no numbers: a corner that several polygons share is written each time. Polygons need not be convex or flat.

**Commands for the scene.** They usually stand at the start of the file and only give default values.

| Command | Meaning |
|---|---|
| `boundingbox xmin ymin zmin xmax ymax zmax` | range of the coordinates |
| `viewpoint x y z` | place of the viewer, measured from the centre of the box, in a scale in which the longest side of the box is 1 |
| `ambientlight r g b` | light that comes from everywhere |
| `lightsources x y z r g b …` | for each light its direction and its colour |

Only the relations between coordinates count, not their size. Surfaces are taken as dull (Lambertian). The report allows further commands for other surfaces.

## Open questions and notes

- The report is the only description that was found. A search for other readers' source code gave nothing.
- `%` begins a remark in the examples; the text of the report doesn't mention it.
- The report doesn't say over which x and y a `mesh` lies, or which side of a polygon is the front. In its tetrahedron the corners run anticlockwise when seen from outside.
- A version with bytes instead of text was planned. No sign of it was found.

## Sources

- [The 3-Script File Format](https://library.wolfram.com/infocenter/TechNotes/198/3ScriptTechReport.txt)
- [entry in the library](https://library.wolfram.com/infocenter/TechNotes/198)
- [note on the package](https://reference.wolfram.com/language/Compatibility/tutorial/Graphics/ThreeScript.html)
