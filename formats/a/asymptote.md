---
id: asymptote
name: "Asymptote drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["asy"]
mime_types: []
platforms: ["Unix", "macOS", "Windows"]
developers: ["Andy Hammerlindl", "John C. Bowman", "Tom Prince"]
first_released: "2004"
date_basis: "first release: Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["MIME type"]
---

# Asymptote drawing

Source text of the Asymptote drawing language, which is made for technical and mathematical figures in two and three dimensions. It was inspired by [MetaPost](../m/metapost-mpx.md), but looks more like C++. Modules of the language are files of the same kind.

## How to recognise it

Plain text without a signature. Lines such as `import graph;`, `size(300,300);` and `draw((0,0)--(0,1));` are typical. The extension is `.asy`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Asymptote](https://github.com/vectorgraphics/asymptote/tree/9c9c9ad36c28191a77656df68ca21a306d59711d) | the open program itself; writes PostScript, PDF, SVG, WebGL, V3D and PRC |

## Documentation

- [Asymptote: description](https://asymptote.sourceforge.io/doc/Description.html): the start of the manual
- [Wikipedia: Asymptote](https://en.wikipedia.org/wiki/Asymptote_%28vector_graphics_language%29): history and an example

## Samples

- [Asymptote gallery](https://asymptote.sourceforge.io/gallery/): many drawings with their source

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The language is described in the [manual](https://asymptote.sourceforge.io/doc/Description.html). A file is a program: it is run, and only then does the picture exist. Labels are set by LaTeX.

## Open questions and notes

None recorded yet.

## Sources

- [Asymptote: description](https://asymptote.sourceforge.io/doc/Description.html)
- [Wikipedia: Asymptote](https://en.wikipedia.org/wiki/Asymptote_%28vector_graphics_language%29)
