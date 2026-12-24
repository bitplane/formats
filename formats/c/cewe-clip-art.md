---
id: cewe-clip-art
name: "CEWE clip art (CLP)"
also_known_as: []
kinds: ["vector"]
extensions: ["clp"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CEWE"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# CEWE clip art (CLP)

A drawing for the photo book programs of CEWE. It is an SVG file whose bytes are written as hexadecimal digits, with other letters scattered in to hide it.

## How to recognise it

A text file whose first character is `a`. After that come only the digits 0 to 9 and small letters, with no blanks. The Windows clipboard and CompuShow also use the ending `.clp` for quite different files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cewe2pdf](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/clipart/clpfile.py) | turns it into SVG and PNG; it also has a small tool of its own for that |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CLP encoding and custom resources](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/clipart/CLP_FILE_FORMAT.md): the coding, and how to make clip art for the program.
- [clpfile.py](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/clipart/clpfile.py): the reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CEWE photo book project](../c/cewe-photo-book.md), the projects in which the drawings are used.

## Technical specification

1. The first character is `a`. It isn't part of the data.
2. Leave out every letter from `g` to `z`. They can stand anywhere and mean nothing.
3. Read what is left as pairs of hexadecimal digits, one byte per pair, high digit first.

The result is an ordinary SVG file.

A project can change the colours of a drawing without changing the file: it lists old and new colours, which are put in place of the fill, stroke and gradient colours of the SVG.

An XML file beside the drawing gives its number, name and category. It names the drawing with the ending `.svg`, though the file has the ending `.clp`.

**Masks for photos** ("passepartouts") are made of two such files. One covers only the opening for the photo and gives its shape, the other covers the whole frame and is painted on top.

## Open questions and notes

- The repository of cewe2pdf has a file for coding assistants (`AGENTS.md`), and a few commits are marked as written with one. This reader is from 2020.

## Sources

- Date: no source
- [CLP encoding and custom resources](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/clipart/CLP_FILE_FORMAT.md)
- [clpfile.py](https://github.com/bash0/cewe2pdf/blob/782448cf25de40c7dc3c81c5510b9e7d3443d047/clipart/clpfile.py)
