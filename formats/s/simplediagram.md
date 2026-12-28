---
id: simplediagram
name: "SimpleDiagrams document"
also_known_as: ["SimpleDiagrams 5 document"]
kinds: ["vector"]
extensions: ["simplediagram", "sdlibrary", "sdvector"]
mime_types: []
platforms: ["macOS"]
developers: ["McQuillen Interactive"]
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
needs: ["date", "second reader"]
---

# SimpleDiagrams document

Diagram of SimpleDiagrams 5 for macOS. A document is a folder that looks like one file on a Mac, with the diagram as JSON and the pictures beside it. The maker has published a complete description with schemas and examples. Older versions of the program saved [SimpleDiagrams sdxml](../s/simplediagrams-sdxml.md).

## How to recognise it

A folder with the ending `.simplediagram` and in it `manifest.json`. That file has the entry `"format": "com.simplediagrams.document"`.

## Versions and variants

The version of the format stands in `format_version`. The program opens all older versions and refuses newer ones.

| Format | Program | New in it |
|---|---|---|
| 10 | 5.0.0 | |
| 14 | 5.0.4 | |
| 15 | 5.0.8 | |
| 17 | 5.0.16 | |
| 18 | 5.1 | |
| 19 | 5.2 | |
| 20 | 5.3 | texts at the ends of a line, audience |
| 21 | 5.4 | lists, folded notes, Gantt charts |
| 22 | 5.4.2 | gradients in vector pictures; a draft when this was written |

The maker's table also gives 16, without a public release. The formats up to 17 are not described in detail.

`.sdlibrary` is a folder of the same kind with a library of shapes. Its formats are numbered 1 to 11 and then 22.

## What opens it

| Program | What it does |
|---|---|
| [SimpleDiagrams](https://www.simplediagrams.com/) | the original program, for macOS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [simplediagrams-file-formats](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/README.md), the maker's description, with [document format 21](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/README.md), its [elements](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/elements.md), [connections](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/connections.md) and [assets](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/assets.md), and the [library format 22](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/library/22/README.md).

## Samples

- [simplediagrams-file-formats](https://github.com/mcquilleninteractive/simplediagrams-file-formats/tree/96b32d2d680ce0db2d5fc2da615d9511dafe274f), example documents of the maker.

## Original software

SimpleDiagrams 5 (McQuillen Interactive).

## Related formats

None known.

## Technical specification

This describes format 21.

| In the folder | |
|---|---|
| `manifest.json` | name and version of the format |
| `document.json` | the diagram |
| `assets` | pictures: `.sdvector`, `.svg`, `.png`, `.jpg`. A file is named after the SHA-256 sum of its bytes |
| `legacy/source.sdxml` | the original of a converted older diagram |

Everything is measured in units of 1/72 inch, from the top left corner, with y downwards. Angles are in degrees, clockwise. Colours are written `#RRGGBB` or `#RRGGBBAA`.

### Pages

`document.json` has a list of 1 to 100 `pages`. A page is packed in three layers, each in an entry `content` of the one around it:

| Layer | Holds |
|---|---|
| outside | `elements` |
| next | `groups`, `background`, guides, and the order of drawing from back to front |
| next | `connections` |
| inside | `id`, `name`, `width`, `height`, grid |

Lists with these names also stand empty in other layers, left over from earlier formats.

### Elements

An element is packed the same way, four layers deep:

| Layer | Holds |
|---|---|
| outside | the user's own data fields, `complex_shape` |
| next | `flip_horizontal`, `flip_vertical`, place of the text |
| next | `is_locked` |
| inside | `id`, `kind`, `frame`, `rotation_degrees`, `z_index`, `text_content`, `style`, `connection_points` |

`frame` is the box before turning. The element turns about its centre.

| `kind` | |
|---|---|
| `rectangle`, `ellipse`, `note`, `text` | drawn by the program |
| `symbol` | shape from a library. Only its name is in the file |
| `editable_vector` | shape with its own drawing, a `.sdvector` file |
| `svg_artwork`, `image` | SVG; PNG or JPEG |
| `path` | line of points, open or closed |
| `complex_shape` | table, lanes, speech bubble, ring, pyramid, Gantt chart and others. Only the settings are stored, not a drawing |
| `unresolved` | part of an old diagram that could not be converted |

`style` has `fill_hex`, `stroke_hex` and `line_width`, and names of textures. Lines keep their width when a shape is made larger.

The points of a `path` count from the corner of the frame. A point has up to two control points for the curve that arrives at it: with none it is a straight line, with one a quadratic curve and with two a cubic curve. A freehand line marked `is_smoothed` has no control points. Its inner points then serve as the control points of quadratic curves that meet halfway between them.

### Connections

A connection has two or more `points` on the page, and may name a shape at each end. `routing` is `direct` or `right_angle`. With `right_angle` the program works out the corners by itself. Colour, width, pattern (`solid`, `dashed`, `dotted`), the shapes at the ends and up to three texts follow.

### Vector pictures: .sdvector

JSON with `"format": "com.simplediagrams.vector-asset"`. `source_view_box` gives the area of the coordinates, which is stretched to the frame. `layers` are drawn in order, the first at the back. A layer has a `path`, a `fill`, a `stroke` and `opacity`.

A path is a list of commands: `["M", x, y]` start, `["L", x, y]` line, `["Q", …]` quadratic curve, `["C", …]` cubic curve, `["Z"]` close. A colour is either fixed (`authored`) or taken from the shape (`linked_diagram_fill`, `linked_diagram_stroke`), so that one picture can be coloured differently each time.

Higher versions add groups with one opacity (2), parts that keep their size (3), outlines that are drawn anew for each size (4) and gradients (5).

## Open questions and notes

- The description is by the maker of the program. A reader by someone else was not found
- A package for sending is still a folder; other systems show it as such

## Sources

- Date: no source
- [simplediagrams-file-formats](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/README.md)
- [document format 21](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/README.md)
- [elements](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/elements.md)
- [connections](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/connections.md)
- [assets](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/document/21/assets.md)
- [library format 22](https://github.com/mcquilleninteractive/simplediagrams-file-formats/blob/96b32d2d680ce0db2d5fc2da615d9511dafe274f/library/22/README.md)
