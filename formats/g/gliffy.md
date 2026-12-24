---
id: gliffy
name: "Gliffy diagram"
also_known_as: []
kinds: ["vector"]
extensions: ["gliffy"]
mime_types: ["application/gliffy+json"]
platforms: ["web"]
developers: ["Gliffy"]
first_released: "2006"
date_basis: "sourced: public beta of the program, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["second reader"]
---

# Gliffy diagram

Diagram of Gliffy, a drawing program that runs in the browser and is often used inside Confluence and Jira. The file is JSON and describes shapes, lines and texts by name.

## How to recognise it

JSON that begins with `{"contentType":"application/gliffy+json","version":"1.1"`. The number of the version may differ.

## Versions and variants

Both examples seen have version 1.1.

## What opens it

| Program | What it does |
|---|---|
| [draw.io](https://www.drawio.com/) | free, open source; imports Gliffy diagrams |
| [Gliffy](https://www.gliffy.com/) | the original program. It exports PDF, JPEG, PNG and SVG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GliffyDiagramConverter.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/importer/GliffyDiagramConverter.java), [Object.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Object.java), [Graphic.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Graphic.java), [GliffyText.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/GliffyText.java), [Constraint.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Constraint.java) and [ArrowMapping.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/importer/ArrowMapping.java), an older version of the importer of draw.io.

## Samples

- [Rally](https://github.com/elastic/rally/blob/6ccdd6b4c350925b01597f4965ff9929217516f0/docs/benchmark_existing.gliffy) and [RocketMQ client](https://github.com/apache/rocketmq-client-go/blob/58d47b429859fb565c0eb1fbe335f18f989c9453/docs/client-design.gliffy), diagrams in the documentation of two projects.

## Original software

Gliffy.

## Related formats

- [draw.io diagram](../d/drawio-diagram.md) is the format that the importer writes.

## Technical specification

| Entry | |
|---|---|
| `contentType`, `version` | see above |
| `metadata` | `title`, `revision`, `exportBorder` |
| `embeddedResources` | `resources`: list with `id`, `mimeType` and `data`. SVG pictures stand here as plain text |
| `stage` | the page: `background`, `width`, `height`, `gridOn` and other settings, the colours of the theme, and `objects` |

An object:

| Entry | |
|---|---|
| `x`, `y`, `width`, `height` | place and size |
| `rotation` | in degrees |
| `id` | number |
| `uid` | name of the shape, such as `com.gliffy.shape.basic.basic_v1.default.right_arrow` |
| `order` | place in the drawing order, a number or `auto` |
| `graphic` | what is drawn |
| `children` | parts of the object. A group has only these |
| `constraints` | for lines: what the ends are fixed to |
| `linkMap` | links, each with a `url` |

`graphic` has a `type`, and an entry with the same name holds the details:

| Type | |
|---|---|
| `Shape` | `tid` (name of the stencil), `strokeWidth`, `strokeColor`, `fillColor`, `gradient`, `dropShadow`, `opacity` from 0 to 1 |
| `Line` | `strokeWidth`, `strokeColor`, `dashStyle` (lengths separated by commas), `startArrow`, `endArrow`, `interpolationType` (`linear`, `orthogonal`, `quadratic`), `controlPath` |
| `Text` | `html`, the text with its font and colour; `valign`, and the space around it |
| `Image` | `url`, the address of a picture or the picture itself as a data address |
| `Svg` | `embeddedResourceId`, a number in `embeddedResources` |
| `Mindmap` | as `Shape`, for the bubbles of a mind map |
| `Link` | known by name only |

`controlPath` is a list of points. They count from the `x` and `y` of the line.

`constraints` has a `startConstraint` and an `endConstraint`. Each names the object with `nodeId`, and the place on it with `px` and `py` as a share of its width and height: 1 and 0.5 is the middle of the right side.

Arrows, as the importer draws them:

| Number | |
|---|---|
| 0 | none |
| 1 | open |
| 2, 17 | filled block |
| 3, 4 | hollow block |
| 5, 7 | diamond, hollow and filled |
| 6 | classic, hollow |
| 8, 18, 19 | classic, filled |
| 9 to 14 | ends for database charts: zero or many, one or many, exactly one, one, zero or one, many |
| 15, 16 | circle, hollow and filled |

The outline of a shape is not in the file. A reader must know what each `uid` looks like. In lanes the first child is the header, and the lanes follow.

## Open questions and notes

- The layout was read from the importer and two files. No description by the maker was found
- Current versions may write more pages or layers than the old importer knows. Such a file was not seen

## Sources

- Date, exports, Confluence and Jira: [Gliffy](https://en.wikipedia.org/wiki/Gliffy), Wikipedia.
- [GliffyDiagramConverter.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/importer/GliffyDiagramConverter.java)
- [Object.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Object.java)
- [Graphic.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Graphic.java)
- [GliffyText.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/GliffyText.java)
- [Constraint.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/model/Constraint.java)
- [ArrowMapping.java](https://github.com/yousafgill/draw.io/blob/1daf1f952b82949f890e044b2c26dbcc3eb2b215/src/com/mxgraph/io/gliffy/importer/ArrowMapping.java)
