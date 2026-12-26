---
id: fractal-lab-curve
name: "Fractal Lab curve"
also_known_as: ["CS", "FR"]
kinds: ["vector"]
extensions: ["cs", "fr"]
mime_types: []
platforms: ["Amiga"]
developers: ["Terry Gintz"]
first_released: "<=1990"
date_basis: "sourced limit: FractalLab 1.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# Fractal Lab curve

Curves of Fractal Lab, a program by Terry Gintz that draws lines which repeat their own shape at every size, such as the snowflake, the dragon curve or a tree. The file holds the settings of a curve.

## How to recognise it

The curves of the Amiga version have the ending `.fr` and are 1,041 to 1,045 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Fractal Lab (Amiga) | the program itself |

## Documentation

No description of the file was found.

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab) at Aminet: what the program does, and the list of its files
- [FILExt's list](https://filext.com/list/c), which gives the ending `.cs` to Fractal Lab and names Mystic Fractal as its maker (not checked: the site refuses automated readers)

## Samples

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab): 38 curves in the package, such as `snowflake.fr`, `dragon.fr` and `bush.fr`

## Original software

- [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab) (1990) at Aminet. A text about the program, `Fractal Lab.Docs`, is in the package

The package was not unpacked for this page.

## Related formats

- [FRA (Fractint)](../f/fra-fractint.md): pictures of another fractal program

## Technical specification

All curves of the Amiga version have nearly the same size (1,041, 1,043 or 1,045 bytes), whether the curve is simple or not. So the file has a fixed layout, with a few bytes that come or go.

Nothing more is known, and nothing about the `.cs` file. It may belong to a later version for another computer.

## Open questions and notes

None recorded yet.

## Sources

- Date: the files of [FractalLab 1.0](https://aminet.net/package/gfx/fract/FractalLab) are dated 27 October 1990
