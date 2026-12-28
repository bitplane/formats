---
id: svga-animation
name: "SVGA animation"
also_known_as: ["SVGA player animation"]
kinds: ["animation"]
extensions: ["svga"]
mime_types: []
platforms: ["Android", "iOS", "Web"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "developer", "samples"]
---

# SVGA animation

Animations for apps and web pages, made of pictures and shapes that move, turn and fade. The name has nothing to do with the graphics cards called SVGA.

## How to recognise it

| Version | File |
|---|---|
| 1.x | a ZIP archive without folders, with a file `movie.spec` |
| 2.x | Protocol Buffers data, packed with zlib |
| 2.x, zipped | a ZIP archive with a file `movie.binary` |

## Versions and variants

| Version | What changed |
|---|---|
| 1.x | the description is JSON; the example in the document has the number 1.1.0 |
| 2.x | Protocol Buffers in the place of JSON; can also hold sound |

## What opens it

| Program | What it does |
|---|---|
| [SVGAPlayer-Web](https://github.com/svga/SVGAPlayer-Web) | plays the animations in a web page |
| [SVGAPlayer-iOS](https://github.com/svga/SVGAPlayer-iOS) | plays them on iOS |
| [svga for Rust](https://github.com/oops-rs/svga) | library that reads 1.x and 2.x and writes files; it does not draw |

## Documentation

- [SVGA-Format, `readme.md`](https://github.com/svga/SVGA-Format/blob/a2e311655c6b6698cad1922bec466cb43369ac4d/JSON/readme.md): the format of 1.x, by its makers, in Chinese
- [SVGA-Format, `svga.json`](https://github.com/svga/SVGA-Format/blob/a2e311655c6b6698cad1922bec466cb43369ac4d/proto/js/svga.json): the Protocol Buffers messages of 2.x
- [svga for Rust, `README.md`](https://github.com/oops-rs/svga/blob/bbd34242162d4fca4c5aae7b0d1a742876479c7b/README.md): the ways in which files are packed

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Names in `movie.spec` of 1.x:

| Name | Meaning |
|---|---|
| `ver` | version of the format |
| `movie` | size of the canvas, frames for each second, and number of frames |
| `images` | names of the pictures and their files, which are PNG |
| `sprites` | the moving parts |

Each sprite names its picture and has a list of frames. A frame has the see-through value, a box, and a matrix that moves and turns the picture. A sprite with the ending `.vector` in the name of its picture is a drawing of shapes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SVGA-Format, `readme.md`](https://github.com/svga/SVGA-Format/blob/a2e311655c6b6698cad1922bec466cb43369ac4d/JSON/readme.md)
- [SVGA-Format, `svga.json`](https://github.com/svga/SVGA-Format/blob/a2e311655c6b6698cad1922bec466cb43369ac4d/proto/js/svga.json)
- [svga for Rust, `README.md`](https://github.com/oops-rs/svga/blob/bbd34242162d4fca4c5aae7b0d1a742876479c7b/README.md)
