---
id: figma-fig
name: "Figma FIG"
also_known_as: []
kinds: ["vector"]
extensions: ["fig"]
mime_types: []
platforms: ["Web", "Windows", "macOS"]
developers: ["Figma"]
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "specification", "samples"]
---

# Figma FIG

The file that the design program Figma saves when you ask for a copy on your own computer. Figma normally keeps its drawings on its own servers. The company has not published the format, and can change it at any time.

## How to recognise it

Extension `.fig`. Files begin with `fig-kiwi` for designs, `fig-jam.` for FigJam boards or `fig-deck` for slides (Grida). [Xfig](../f/fig.md) files use the same extension.

## Versions and variants

The header has a version number after the signature. A list of versions was not found.

## What opens it

| Program | What it does |
|---|---|
| Figma | original program: reads and writes |
| OpenPencil | "read and write native Figma files", according to its README |
| Grida | imports designs; does not write |
| openfig-core | gives the full list of objects, but does not draw them |
| figma-to-json | gives the contents as JSON |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Grida: importing .fig files](https://grida.co/docs/wg/feat-fig/): describes the container

## Samples

None recorded yet.

## Original software

- [Figma](https://www.figma.com/), web and desktop program

## Related formats

- [Adobe XD document](../a/adobe-xd.md): the documents of another program for screen designs

## Technical specification

From Grida: an 8-byte signature and a 4-byte version (little-endian). Packed chunks follow. The first describes the data types, in a system called Kiwi, and the next holds the drawing itself, written with those types.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Figma>
- <https://github.com/open-pencil/open-pencil>
- <https://github.com/yagudaev/figma-to-json>
- <https://cdn.jsdelivr.net/npm/openfig-core@0.4.1/README.md>
- [Grida: importing .fig files](https://grida.co/docs/wg/feat-fig/)
