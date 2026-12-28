---
id: json-canvas
name: "JSON Canvas (CANVAS)"
also_known_as: ["Obsidian Canvas"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["canvas"]
mime_types: []
platforms: ["any"]
developers: ["Obsidian"]
first_released: "2024"
date_basis: "sourced: [specification 1.0](https://github.com/obsidianmd/jsoncanvas/blob/d23f60b99a33ae194711658d0750dd1bf066eaaa/spec/1.0.md); Obsidian used it from December 2022, 11 March 2024"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# JSON Canvas (CANVAS)

An endless sheet with cards and arrows between them, for notes and mind maps. It was made for the note program Obsidian, which later published it as an open format for everyone.

## How to recognise it

JSON text. The top object holds `nodes` and `edges`, both lists and both optional. There is no mark or version number.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Obsidian (closed) | the original program |
| JSON Canvas site | lists other programs that use the format |

## Documentation

- [JSON Canvas 1.0](https://github.com/obsidianmd/jsoncanvas/blob/d23f60b99a33ae194711658d0750dd1bf066eaaa/spec/1.0.md): the specification, under the MIT licence
- [jsoncanvas.org](https://jsoncanvas.org/): the site of the format
- [Obsidian](https://en.wikipedia.org/wiki/Obsidian_%28software%29) on Wikipedia

## Samples

None recorded yet.

## Original software

- [Download page of Obsidian](https://obsidian.md/download), the present version

It was not opened for this page.

## Related formats

None known.

## Technical specification

Every node has an `id`, a `type`, a place `x` and `y`, and a `width` and `height`, all whole numbers of pixels. The order in the list is the order of drawing, the first at the bottom.

| Type | Holds |
|---|---|
| `text` | text with Markdown |
| `file` | the path of a file |
| `link` | a web address |
| `group` | a frame, with a label and perhaps a background picture |

An edge names two nodes in `fromNode` and `toNode`. It can also name the sides where it starts and ends, an arrow or none for each end, a colour and a label. A colour is either `#RRGGBB` or a number from `"1"` (red) to `"6"` (purple); each program picks its own shades for the numbers.

## Open questions and notes

None recorded yet.

## Sources

- [JSON Canvas 1.0](https://github.com/obsidianmd/jsoncanvas/blob/d23f60b99a33ae194711658d0750dd1bf066eaaa/spec/1.0.md)
- [jsoncanvas.org](https://jsoncanvas.org/)
- [Obsidian](https://en.wikipedia.org/wiki/Obsidian_%28software%29)
