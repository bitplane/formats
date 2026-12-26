---
id: fractal-lab-curve
name: "Fractal Lab curve"
also_known_as: ["CS", "FR"]
kinds: ["vector"]
extensions: ["cs", "fr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Terry Gintz"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering"]
---

# Fractal Lab curve

Curves of Fractal Lab, a program by Terry Gintz that draws lines which repeat their own shape at every size, such as the snowflake, the dragon curve or a tree. The file holds the settings of a curve.

## How to recognise it

The curves of the Amiga version have the ending `.fr` and begin with the word `FRACTAL` and two zero bytes (`46 52 41 43 54 41 4C 00 00`). All 38 in the package do. They are 1,041 to 1,045 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fractal Lab (Amiga) | the program itself |

## Documentation

No description of the file was found.

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab) at Aminet: the guide `Fractal Lab.Docs` in the package explains everything that is saved in a file
- [FILExt's list](https://filext.com/list/c), which gives the ending `.cs` to Fractal Lab and names Mystic Fractal as its maker (not checked: the site refuses automated readers)

## Samples

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab): 38 curves in the package, such as `snowflake.fr` (1,041 bytes), `polya.fr` (1,043) and `bush.fr` (1,045)

## Original software

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab) (1990) at Aminet, with a guide

## Related formats

- [FRA (Fractint)](../f/fra-fractint.md): pictures of another fractal program

## Technical specification

The order of the bytes isn't described. The guide tells what a file holds:

- the settings of the menu Flags: ALTERNATE, RANDOMSIDES, RANDOMREVERSE, ALTFIRSTPOS and REVRIGHTSIDE. They rule on which side of a line the next smaller copy is drawn, and in which direction
- the colour of the background, one of 8
- the level, which is how many times the shape is repeated in itself, up to 20
- the generator, the shape that replaces each line, with up to 30 pieces
- the initiator, the lines to start with, also with up to 30 pieces

| A piece of | has |
|---|---|
| the generator | direction (-180 to 180 degrees), length as a part of the line (-1.0 to 1.0; below zero moves without drawing), side (0 right, 1 left), one of 8 colours |
| the initiator | direction (0 to 359 degrees), length in pixels (1 to 672), side, start and end on the screen |

The screen of the program has 672 x 432 pixels.

All files have nearly the same size, whether the curve is simple or not. Nothing is known about the `.cs` file. It may belong to a later version for another computer.

## Open questions and notes

None recorded yet.

## Sources

- Date: the guide of [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab), which says 1990; the curves are dated 27 October 1990
