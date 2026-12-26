---
id: adobe-xd
name: "Adobe XD document"
also_known_as: ["Adobe Experience Design", "Sparkler"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["xd"]
mime_types: ["application/vnd.adobe.sparkler.project+dcxucf"]
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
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
needs: ["samples", "specification"]
---

# Adobe XD document

The document of Adobe XD, a program for the design of screens and web pages. It is a ZIP archive with drawings as JSON: artboards with shapes, groups, text and pictures, and the links between the screens.

## How to recognise it

A ZIP archive in the form of [Adobe Universal Container Format (UCF)](../a/adobe-ucf.md). At offset 38 stands `application/vnd.adobe.sparkler.project+dcxucf`. Inside are the entry `manifest` and at least one entry `graphicContent.agc`.

## Versions and variants

- A public file list for JavaScript gives the value 6 for `manifest-format-version` and the type `application/vnd.adobe.sparkler.project+dcx` inside the manifest.

## What opens it

| Program | What it does |
|---|---|
| [XdParser](https://github.com/kyubuns/XdParser/blob/f7063d1ca8e062fb50cf093ea47ed99c69439724/XdParser/XdFile.cs) (C#) | reads artboards, objects, symbols and pictures |
| [xd-parse](https://github.com/beaulac/xd-parse/blob/eebc3076402eaf5ca2d8cda7190abea183b7618a/index.js) (JavaScript) | reads artboards and draws them as HTML |
| [xd-file](https://github.com/Lona/xd-file/blob/c403414867408ad3e2b551312262bcf376922b49/index.d.ts) (JavaScript) | reads and writes the parts of the archive |
| [xd_parser](https://github.com/spiretrading/xd_parser/blob/6883e9f861ee838cc79f701cd5652a772702e884/xd_parser.py) (Python) | reads specification drawings made in a set way |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XdFile.cs](https://github.com/kyubuns/XdParser/blob/f7063d1ca8e062fb50cf093ea47ed99c69439724/XdParser/XdFile.cs) in XdParser: the classes for all JSON fields it knows
- [render-artboard.js](https://github.com/beaulac/xd-parse/blob/eebc3076402eaf5ca2d8cda7190abea183b7618a/render-artboard.js) in xd-parse
- [index.d.ts](https://github.com/Lona/xd-file/blob/c403414867408ad3e2b551312262bcf376922b49/index.d.ts) in xd-file: the manifest and the shared parts, as types

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Adobe Universal Container Format (UCF)](../a/adobe-ucf.md), the container
- [Sketch](../s/sketch.md) and [Figma FIG](../f/figma-fig.md), documents of similar programs
- [Adobe Dimension document](../a/adobe-dimension-dn.md), another package of this kind

## Technical specification

### Archive

| Entry | Content |
|---|---|
| `mimetype` | the media type |
| `manifest` | JSON: list of all parts |
| `artwork/<artboard>/graphics/graphicContent.agc` | JSON: one artboard |
| `resources/graphics/graphicContent.agc` | JSON: shared parts |
| `resources/<id>` | pictures, under their id and without ending |
| `preview.png`, `thumbnail.png` | small pictures of the document |
| `META-INF/metadata.xml` | XMP |

The manifest is a tree. Its `children` have a `path`, further `children` and `components`; a component has `path`, `type` (a media type), `rel` and often `width` and `height`. The child with the path `artwork` holds the artboards, each with its folder name as `path` and with the name that the user sees.

### Artboard

The file has `version`, `children`, `resources` and `artboards`. The last two have an `href` to the file of the shared parts. The only child is an object of the type `artboard`, whose `artboard.children` are the objects of the drawing. Its `artboard.ref` is the key of the artboard in the shared file.

### Shared file

- `artboards`: for each key the `name`, `x`, `y`, `width`, `height` and `viewportHeight`. The place is that on the working area.
- `resources.gradients` and `resources.clipPaths`
- `resources.meta.ux`: `symbols` (the masters of components), `colorSwatches`, `documentLibrary`

### Object

| Field | Meaning |
|---|---|
| `type` | `shape`, `group`, `text` and others |
| `id`, `name` | |
| `visible` | false: hidden |
| `transform` | `a`, `b`, `c`, `d`, `tx`, `ty`: an affine map as in SVG |
| `style` | `fill`, `stroke`, `font`, `textAttributes`, `opacity`, `isolation` |
| `shape`, `group`, `text` | the content, by type |
| `meta.ux` | marks of the editor: symbols, states, links, repeat grid |

A `shape` has its own `type`: `rect` (`x`, `y`, `width`, `height`, `r`), `circle` and `ellipse` (`cx`, `cy`, `r` or `rx`, `ry`), `line` (`x1`, `y1`, `x2`, `y2`), `path` (`path`, the text of an SVG path) and `compound` (made from the shapes in `children`). `r` is a number or a list of numbers.

A colour has `mode`, `value` with `r`, `g` and `b`, and an optional `alpha`. A picture is a fill of the type `pattern`. Its `pattern.meta.ux.uid` is the name of the entry in `resources`.

A `text` has the letters in `rawText`. `paragraphs` holds its lines; each line is a list of parts with `from`, `to`, `x` and `y`, where `from` and `to` are places in `rawText`. The library that has these fields only lists them and doesn't use them.

`stroke` has `width`, `align` (`inside` or `outside`; otherwise on the middle of the line), `cap`, `join`, `miterLimit` and `dash`.

An object can have a `syncSourceGuid`. XdParser lists this field without using it; from its name it points to the master of a component.

## Open questions and notes

- The readers don't agree on everything they cover. Repeat grids and states are read only by XdParser.
- No description by Adobe was found.
- Still to find: the kinds of objects beyond those that the readers know

## Sources

- Date: no source
- [XdParser: XdFile.cs](https://github.com/kyubuns/XdParser/blob/f7063d1ca8e062fb50cf093ea47ed99c69439724/XdParser/XdFile.cs), [SvgUtil.cs](https://github.com/kyubuns/XdParser/blob/f7063d1ca8e062fb50cf093ea47ed99c69439724/XdParser/SvgUtil.cs)
- [xd-parse: index.js](https://github.com/beaulac/xd-parse/blob/eebc3076402eaf5ca2d8cda7190abea183b7618a/index.js), [load-artboard.js](https://github.com/beaulac/xd-parse/blob/eebc3076402eaf5ca2d8cda7190abea183b7618a/load-artboard.js), [render-artboard.js](https://github.com/beaulac/xd-parse/blob/eebc3076402eaf5ca2d8cda7190abea183b7618a/render-artboard.js)
- [xd-file: index.d.ts](https://github.com/Lona/xd-file/blob/c403414867408ad3e2b551312262bcf376922b49/index.d.ts)
- [xd_parser.py](https://github.com/spiretrading/xd_parser/blob/6883e9f861ee838cc79f701cd5652a772702e884/xd_parser.py)
- [XMP Toolkit SDK: UCF_Handler.cpp](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/UCF_Handler.cpp)
