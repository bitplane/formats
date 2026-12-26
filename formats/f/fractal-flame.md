---
id: fractal-flame
name: "Fractal flame parameters"
also_known_as: ["flam3 genome"]
kinds: ["vector"]
extensions: ["flame", "flam3"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["Scott Draves"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the oldest description; 2003-06-02"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Fractal flame parameters

The recipe for a fractal flame, a picture made by sending random points through a set of formulas. The file holds the formulas, the view, the colours and the quality; a program computes the picture from them. It is the format of flam3, and Apophysis, JWildfire and Chaotica use the same core with additions of their own.

## How to recognise it

An XML text with one or more `<flame>` elements, which contain `<xform>` elements with an attribute `coefs`. The outer element differs from program to program (`<flames>` and others).

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Older form | Not XML; the program `convert-flame` turned it into the new one | [flam3's list of changes](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/README.txt) |
| XML form | Came with version 1.5 of flam3 on 2 June 2003 | [flam3's list of changes](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/README.txt) |
| `<palette>` with hexadecimal digits | Came with version 2.7 on 27 September 2006 | [flam3's list of changes](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/README.txt) |

## What opens it

| Program | What it does |
|---|---|
| [flam3](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/parser.c) | reads and writes it, and computes pictures and animations |
| [JWildfire](https://github.com/thargor6/JWildfire/blob/33449bbf646ab772aabb3f91718fa63baf62b57e/src/org/jwildfire/create/tina/io/AbstractFlameReader.java) | reads files of flam3 and its own, which have more attributes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [flam3's README](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/README.txt): how to use the programs, and a long list of changes with dates.
- [parser.c](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/parser.c): the XML reader of flam3.
- [The Fractal Flame Algorithm](http://flam3.com/flame_draves.pdf) by Scott Draves and Erik Reckase: the mathematics and the list of variations.

## Samples

None recorded yet.

## Original software

- [flam3](https://github.com/scottdraves/flam3), [JWildfire](https://github.com/thargor6/JWildfire) and [Apophysis 7X](https://github.com/xyrus02/apophysis-7x), all with source.

## Related formats

None known.

## Technical specification

**`<flame>`.** Attributes give the view (`size` in pixels, `center`, `scale` in pixels per unit, `rotate`, `zoom`), the work to do (`quality` in samples per pixel, `supersample` or `oversample`, `filter`, `passes`, `temporal_samples`) and the tone (`background` as three numbers, `brightness`, `contrast`, `gamma`, `vibrancy`, `hue`). `time` is the place of the flame in an animation: several flames in one file with different times are its key pictures.

**`<xform>`.** One formula. `<finalxform>` is applied to every point after the others.

- `weight`: how often it is chosen. `chaos`: weights that depend on the formula used before.
- `color`: place in the palette from 0 to 1. `color_speed` or the older `symmetry`: how much the colour moves towards it. `opacity`: how visible it is.
- `coefs`: six numbers a d b e c f, three pairs. The point (x, y) becomes (a·x + b·y + c, d·x + e·y + f).
- `post`: six numbers of the same kind, applied after the variations.
- One attribute for each variation used, with its share, such as `linear="0.5" spherical="0.5"`. Some variations have more attributes for their own parameters, such as `julian_power`.

**Colours.** 256 colours, given in one of these ways:

- `<palette count="256" format="RGB">` with six hexadecimal digits for each colour; with `format="RGBA"` eight digits. Blanks between them are allowed.
- `<colors count="256" data="…">` with eight digits for each colour, of which the first two are `00`.
- `<color index="0" rgb="r g b"/>`, one element for each colour, with numbers from 0 to 255.
- `<palette index0="…" hue0="…" index1="…" hue1="…" blend="…"/>`, a mixture of two palettes from the program's own list.
- The attribute `palette` of `<flame>`, a number in the program's own list of palettes. A file of the last two kinds can be shown in the right colours only with that list.

**Others.** `<symmetry kind="…">` adds formulas for a rotation or a mirror. `<edit>` keeps the history of the flame with names and dates. `<motion>` inside an `<xform>` changes its values with the time.

## Open questions and notes

- Programs leave out attributes and variations that they don't know, so the same file can look different in another program.

## Sources

- [flam3's README](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/README.txt)
- [parser.c](https://github.com/scottdraves/flam3/blob/1cdfc77275821182ad3c057e629c75a240dd52d3/parser.c)
- [The Fractal Flame Algorithm](http://flam3.com/flame_draves.pdf)
