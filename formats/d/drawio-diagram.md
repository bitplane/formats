---
id: drawio-diagram
name: "draw.io diagram"
also_known_as: ["diagrams.net diagram", "mxGraph model", "mxfile"]
kinds: ["vector"]
extensions: ["drawio", "dio", "xml"]
mime_types: []
platforms: ["Web", "Windows", "macOS", "Linux"]
developers: ["JGraph Ltd"]
first_released: ">=2011"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# draw.io diagram

Diagrams of the drawing program draw.io, also called diagrams.net: flow charts, networks, floor plans. A file is XML with one or more pages. The same XML can be hidden in a PNG, SVG, PDF or HTML file, so that an exported picture can be opened and edited again.

## How to recognise it

XML whose root is `<mxfile` or, for a single page, `<mxGraphModel`. In a PNG look for a `tEXt` chunk with the key `mxfile`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Plain | The page is readable XML; the default now | the maker's configuration page |
| Packed | The page is a block of base64 text (option `compressXml`) | the maker's configuration page |
| In a picture or page | The XML inside PNG, SVG, PDF or HTML | the maker's page on formats |

## What opens it

| Program | What it does |
|---|---|
| draw.io | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [draw.io: file formats](https://www.drawio.com/doc/faq/save-file-formats): which files can carry a diagram.
- [Schema of the files](https://github.com/jgraph/drawio-mcp/blob/05210d75036ba8ab47374d4bea2f8ff76f565e49/shared/mxfile.xsd) and [notes on the XML](https://github.com/jgraph/drawio-mcp/blob/05210d75036ba8ab47374d4bea2f8ff76f565e49/shared/xml-reference.md): written by the maker for language models. Its repository has files for Claude (`CLAUDE.md`), and most commits are marked as written with it.
- [Packing and unpacking of a page](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/grapheditor/Graph.js): the functions `compress` and `decompress`.
- [Reading from SVG, PDF and HTML, and writing into PNG](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/diagramly/Editor.js): where the diagram is.
- [Reading from PNG](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/grapheditor/Editor.js): the function `extractGraphModelFromPng`.
- [Configuration](https://www.drawio.com/doc/faq/configure-diagram-editor): the option for packed pages.

## Samples

None recorded yet.

## Original software

- [draw.io](https://www.drawio.com/), free.

## Related formats

- [Excalidraw drawing](../e/excalidraw.md), another web program that hides its drawing in exported pictures.
- [PNG](../p/png.md) and [Scalable Vector Graphics](../s/scalable-vector-graphics.md), which can carry a diagram.
- [Gliffy diagram](../g/gliffy.md), diagrams that draw.io can import.

## Technical specification

**Structure**

| Element | Meaning |
| --- | --- |
| `mxfile` | root; attributes such as `host`, `modified`, `agent`, `version` and `pages` say how it was made |
| `diagram` | one page, with `id` and `name` |
| `mxGraphModel` | settings of the page: `grid`, `gridSize`, `pageWidth`, `pageHeight`, `background`, `math` and others. The page is 850 by 1100 if no size is given, by the schema |
| `root` | list of cells |
| `mxCell` | a shape, a line, a layer or a group |
| `object` or `UserObject` | wraps a cell that has data of its own: `label`, `link`, `tags`, `tooltip` and free attributes |

**Cells.** Each has an `id` and, except for the first, a `parent`. Cell 0 is the root. Cells directly under it are layers; the first is usually 1. `vertex="1"` marks a shape and `edge="1"` a line, which names the cells at its ends in `source` and `target`. `value` is the text, plain or HTML. `style` is a list such as `shape=ellipse;fillColor=#FFFFFF;`.

**Places.** A cell has an `mxGeometry` with `x`, `y`, `width` and `height`, measured from the parent. With `relative="1"` the values are relative to the parent or to the line. A geometry can also have a second rectangle, `mxRectangle`, for a folded group. Lines have `mxPoint` elements for free ends (`sourcePoint`, `targetPoint`) and an `Array as="points"` for bends.

**Packed pages.** The element `diagram` then holds text instead of `mxGraphModel`. Undo it in three steps: decode base64, unpack raw deflate (no zlib head), and decode the `%xx` codes of a URI. The result is the XML of `mxGraphModel`.

**In other files**

| File | Where |
| --- | --- |
| PNG | `tEXt` chunk with the key `mxfile`, before the first `IDAT`; the value is the XML with `%xx` codes. The reader also accepts the key `mxGraphModel` and the chunk `zTXt`; that one holds a zlib stream, in files of an older command-line tool a raw deflate stream |
| SVG | attribute `content` of the root element: XML, XML with `%xx` codes, or base64 |
| PDF | the entry `/Subject` holds the XML with `%xx` codes; or the XML is an attached file of the type `application/vnd.jgraph.mxfile` |
| HTML | an element with the class `mxgraph`. Its attribute `data-mxgraph` holds JSON with the XML in the field `xml`; without that attribute, an inner `div` holds the packed text |

## Open questions and notes

- mxGraph, the library below, is older than the program (2005). Whether its first versions wrote the same XML wasn't checked.
- The values of `style` depend on the shape, and new shapes are added often.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Diagrams.net) gives 2011 for the first version of the program, under the name Diagramly.
- [draw.io: file formats](https://www.drawio.com/doc/faq/save-file-formats)
- [Schema of the files](https://github.com/jgraph/drawio-mcp/blob/05210d75036ba8ab47374d4bea2f8ff76f565e49/shared/mxfile.xsd)
- [notes on the XML](https://github.com/jgraph/drawio-mcp/blob/05210d75036ba8ab47374d4bea2f8ff76f565e49/shared/xml-reference.md)
- [Packing and unpacking of a page](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/grapheditor/Graph.js)
- [Reading from SVG, PDF and HTML, and writing into PNG](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/diagramly/Editor.js)
- [Reading from PNG](https://github.com/jgraph/drawio/blob/cdf72adce764bcc945fab900b1213df3013418ec/src/main/webapp/js/grapheditor/Editor.js)
- [Configuration](https://www.drawio.com/doc/faq/configure-diagram-editor)
