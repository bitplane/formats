---
id: chrysalisp-whiteboard
name: "ChrysaLisp Whiteboard drawing"
also_known_as: ["CWB"]
kinds: ["vector"]
extensions: ["cwb"]
mime_types: []
platforms: ["ChrysaLisp"]
developers: ["Chris Hinsley"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# ChrysaLisp Whiteboard drawing

The drawings of Whiteboard, a program for the experimental operating system ChrysaLisp. The file is a tree of names and values written as Lisp text, and its shapes are SVG paths. ChrysaLisp can show it wherever it shows a picture.

## How to recognise it

Text that starts with `((:Emap 1)`, a new line, a tab and `:version 1`.

## Versions and variants

Only version 1 has been seen, and only that version is read. A comment in the source says that the format may still change without notice before ChrysaLisp 8.0. Earlier files had layers; now there is one list of objects.

## What opens it

| Program | What it does |
|---|---|
| [ChrysaLisp](https://github.com/vygr/ChrysaLisp) (written with the help of AI) | its program Whiteboard and its command `cwb` make, change and draw the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [doc.inc](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/lib/cwb/doc.inc), the document, with the code that saves and loads it
- [Whiteboard](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/docs/apps/whiteboard.md), the guide for users
- [whiteboard.md](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/docs/ai_digest/whiteboard.md), notes for programmers, with a part on the file

All three were written with the help of AI.

## Samples

- [test.cwb](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/apps/media/whiteboard/data/test.cwb), an example in the repository

## Original software

- ChrysaLisp's Whiteboard

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md): the source of the path language
- [ChrysaLisp pixmap (CPM)](../c/chrysalisp-cpm.md): ChrysaLisp's pixel pictures

## Technical specification

The file is one map with these keys:

| Key | What it holds |
|---|---|
| `:version` | 1 |
| `:width`, `:height` | size of the picture |
| `:background` | a colour, 0 for none |
| `:style`, `:grid` | the paper to work on: plain, grid, lines or axes, and the distance of the lines. This is not part of the picture |
| `:next_id` | the next free number for an object |
| `:items` | the objects, the lowest first |
| `:props`, `:view`, `:tools` and others | further data, the last view, and tools that lay on the board |

Lists are written as `((:list n) ...)` with their length. A colour is a decimal number for alpha, red, green and blue in 32 bits, alpha highest.

An object is a list that starts with `:shape` or `:group`, followed by names and values. Only values that differ from the usual ones are written.

| Name | Meaning | If missing |
|---|---|---|
| `:id` | number of the object | 0 |
| `:name` | a name for it | empty |
| `:user` | who made it; 0 is the teacher | 0 |
| `:kind` | `:path` or `:text` | `:path` |
| `:d` | the SVG path, with the commands M L H V C S Q T A Z in capitals or small letters | empty |
| `:fill` | fill colour, 0 for none | 0 |
| `:stroke` | line colour, 0 for none | black |
| `:width` | line width | 2 |
| `:rule` | `:nonzero` or `:evenodd` | `:nonzero` |
| `:join` | `:miter`, `:bevel` or `:round` | `:round` |
| `:cap1`, `:cap2` | the two ends of a line: `:butt`, `:square`, `:tri`, `:arrow` or `:round` | `:round` |
| `:text`, `:font`, `:font_size` | for texts | OpenSans, 24 |
| `:pos` | where the object's own origin lies | 0, 0 |
| `:angle` | turn about that origin, in radians | 0 |
| `:scale` | size along its own two sides | 1, 1 |
| `:items` | the objects of a group | none |

An object is scaled first, then turned, then moved. Slanting is not possible. There are also places for further data (`:props`) and for a script (`:script`), which nothing runs yet. Unknown names are kept and written back.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [doc.inc](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/lib/cwb/doc.inc)
- [Whiteboard](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/docs/apps/whiteboard.md)
- [whiteboard.md](https://github.com/vygr/ChrysaLisp/blob/28d3bfaf53cb911209931f8b52f0c7f3cec95869/docs/ai_digest/whiteboard.md)
