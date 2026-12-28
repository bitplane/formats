---
id: layouteditor-macro-dump
name: "LayoutEditor macro dump"
also_known_as: []
kinds: ["vector"]
extensions: ["layout"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["juspertor"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "versions"]
---

# LayoutEditor macro dump

Shapes of a chip layout, saved by the program LayoutEditor as a small program in its own macro language. Running the macro draws the shapes again.

## How to recognise it

The text begins with `#!/usr/bin/layout`. The next lines begin with `#name=` and `#help=`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LayoutEditor | writes the files and runs them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LayoutEditor: macro dump](https://layouteditor.org/layout/file-formats/macrodump): a whole example.

## Samples

- The [help page on the format](https://layouteditor.org/layout/file-formats/macrodump) prints a whole small file

## Original software

- [LayoutEditor](https://layouteditor.org/)

## Related formats

- [OASIS (chip layout)](../o/oasis-chip-layout.md), which the same program reads and writes.

## Technical specification

Plain text in a language like C++. After the lines with `#` comes `int main(){ … }`. It takes the open cell or adds a new one, and then makes one element after another:

| Element | How it is made |
| --- | --- |
| Polygon | A `pointArray` is set to a size, `set(number, x, y)` gives each point, and `addPolygon(points, layer)` adds it. In the example the last point is the first one again |
| Text | `addText(layer, point, "text")`, then `setWidth`, `setPresentation` and `scale` |
| Another cell | `findCell("name")`, then `addCellref(cell, point)` and `rotate(degrees)` |

A cell that is only placed isn't in the file: it has to be in the design already.

## Open questions and notes

- The page shows an example, not a list of all calls.

## Sources

- Date: no source
- [LayoutEditor: macro dump](https://layouteditor.org/layout/file-formats/macrodump)
