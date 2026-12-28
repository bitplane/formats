---
id: therion
name: "Therion cave survey (TH, TH2)"
also_known_as: ["Therion data", "Therion scrap", "thconfig"]
kinds: ["scientific or geospatial", "vector"]
extensions: ["th", "th2", "thconfig"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Stacho Mudrák", "Martin Budaj"]
first_released: "1999"
date_basis: "sourced: [The Therion Book](https://therion.speleo.sk/downloads/thbook.pdf): a first small version worked at Christmas 1999; the input format was settled in 2000\u20132001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Therion cave survey (TH, TH2)

Files of Therion, a free program that draws cave maps and 3D models. A `.th` file has the measurements, a `.th2` file has the drawing of a piece of cave with points, lines and areas.

## How to recognise it

Text files. A `.th` file has pairs of commands such as `survey … endsurvey` and `centreline … endcentreline`. A `.th2` file has `scrap … endscrap`. Both can begin with a line `encoding utf-8`.

## Versions and variants

| File | Content |
|---|---|
| `.th` | measurements and the structure of the cave |
| `.th2` | drawings, called scraps |
| `thconfig` | tells the program what to make |

## What opens it

| Program | What it does |
|---|---|
| Therion (Windows, macOS, Linux, free) | the original program; turns the files into PDF maps, 3D models and other formats |

## Documentation

- [The Therion Book](https://therion.speleo.sk/downloads/thbook.pdf), manual by Stacho Mudrák and Martin Budaj
- [Therion by examples](https://therion.speleo.sk/wiki/_export/xhtml/tbe:wiki2), Therion wiki
- [Therion, source code](https://github.com/therion/therion/tree/0e95c70af311437349755320abc9894e1186a0b4)

## Samples

- [A short `.th` file](https://therion.speleo.sk/wiki/tfc:3121) on the Therion wiki
- The folder `samples` in the [source code](https://github.com/therion/therion/tree/0e95c70af311437349755320abc9894e1186a0b4)

## Original software

- [Therion](https://therion.speleo.sk/)

## Related formats

- [Survex survey data (SVX)](../s/survex-svx.md): measurements for another cave program, written in nearly the same way
- [Survex 3D image file (3D)](../s/survex-3d.md): 3D cave drawing

## Technical specification

Main commands: `encoding`, `input` (reads another file), `survey`, `centreline`, `scrap`, `point`, `line`, `area`. The Therion Book describes each with its options.

## Open questions and notes

None recorded yet.

## Sources

- [The Therion Book](https://therion.speleo.sk/downloads/thbook.pdf)
- [Therion by examples](https://therion.speleo.sk/wiki/_export/xhtml/tbe:wiki2)
- [Therion, source code](https://github.com/therion/therion/tree/0e95c70af311437349755320abc9894e1186a0b4)
