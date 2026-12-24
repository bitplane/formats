---
id: keynote-presentation
name: "Apple Keynote presentation"
also_known_as: ["APXL", "IWA"]
kinds: ["document, catalogue or container", "raster and vector"]
extensions: ["key", "apxl", "iwa", "kth"]
mime_types: []
platforms: ["macOS", "iOS", "iCloud"]
developers: ["Apple"]
first_released: "2003"
date_basis: "release of Keynote 1.0, 7 January 2003"
registry_ids:
  just_solve: "Keynote"
  pronom: ["fmt/646"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Apple Keynote presentation

Slides of Apple's Keynote. There are three quite different layouts, made one after the other. The first two are XML. The third is binary.

## How to recognise it

A folder (Mac OS shows it as one file) or a ZIP file. Look at the names inside it:

| Name inside | Layout |
|---|---|
| `presentation.apxl` | Keynote 1 |
| `index.apxl` or `index.apxl.gz` | Keynote 2 to 5 |
| `Index.zip`, or `Index/Document.iwa` | Keynote 6 and later |

## Versions and variants

| Layout | Years | What it is |
|---|---|---|
| Keynote 1 | 2003 | XML; Apple published the schema |
| Keynote 2 to 5 | from 2005 | XML with other elements; the namespace is `http://developer.apple.com/namespaces/keynote2` |
| Keynote 6 and later | from October 2013 | Protocol Buffers in blocks packed with Snappy, ending `.iwa` |

Themes end in `.kth`. Pages and Numbers use the same two later layouts.

## What opens it

| Program | What it does |
|---|---|
| Keynote | makes and opens the files |
| LibreOffice | reads all three layouts with the library libetonyek |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical Note TN2067](https://developer.apple.com/library/archive/technotes/tn2002/tn2067.html): the schema of Keynote 1, Apple, February 2003
- [Technical Note TN2073](https://developer.apple.com/library/archive/technotes/tn2002/tn2073.html): slides of Keynote 1 explained with examples, Apple, May 2003
- Source of libetonyek: [how it tells the layouts apart](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/EtonyekDocument.cpp), [Keynote 2 to 5](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/KEY2Parser.cpp), [Keynote 6](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/KEY6Parser.cpp), [parts shared by the binary formats](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWAParser.cpp), [object index](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWAObjectIndex.cpp), [Snappy blocks](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWASnappyStream.cpp)
- ArchiveTeam wiki: [Keynote](http://fileformats.archiveteam.org/wiki/Keynote), [iWork](http://fileformats.archiveteam.org/wiki/IWork)

## Samples

None recorded yet.

## Original software

- [Wikipedia: Keynote](https://en.wikipedia.org/wiki/Keynote_(presentation_software))

## Related formats

None known.

## Technical specification

### Keynote 1

From Apple's Technical Notes. `presentation.apxl` is the document. Pictures and sounds lie next to it. `tiny` has small versions of the pictures. `thumbs` has small pictures of the slides. Both can be left out.

The root is `presentation`, with `version` "36". It has `metadata`, `theme` (with `slide-size` and the `master-slides`), `slide-list` and `ui-state`.

Each `slide` names its master in `master-slide-id`. What it does not set comes from the master. It has:

| Element | Contents |
|---|---|
| `drawables` | the objects, from the lowest to the highest |
| `background-fill-style` | background |
| `bullets` | the text of the `body` field, with a `level` for each `bullet` |
| `transition-style` | change to the next slide: `type`, such as `apple:dissolve`, and `duration` in seconds |
| `events` | `build` elements, in their order; each names an object in `target-id` |
| `thumbnails`, `guides`, `notes` | small pictures, guide lines, notes |

| Object | Main attributes |
|---|---|
| `title`, `body` | `visibility`, `location`, `size` |
| `shape` | `path`, `transformation` |
| `line` | `head`, `tail`, `transformation` |
| `image` | `image-data` (file name), `natural-size`, `transformation` |
| `textbox` | `size`, `transformation`; the text is in `content`, with `span` for other styles |
| `g` | group of objects |
| `plugin` | table or chart |

- **Path**: a short form of the SVG path. `M x y`, `L x y`, `C x1 y1 x2 y2 x y` and `Z`. Its top left corner must lie at 0,0. Keynote itself uses a square of 100 × 100.
- **Transformation**: six numbers a b c d tx ty. x' = a·x + c·y + tx, y' = b·x + d·y + ty.
- **Colour**: three or four numbers from 0 to 1 (red, green, blue, opacity), or `g` and a grey value, or `c`, `y`, `m`, `k` with one number each, or a name from a colour catalogue.
- **Styles** in a `styles` element: `fill-style` with `fill-type` none, color, gradient or image; `dash-style`; `shadow-style` with `angle`, `offset`, `radius`, `opacity`, `color`; `line-head-style` and `line-tail-style` with a path.
- **Dashes**: `pattern` is none, solid, or up to six lengths. Multiply them by `stroke-width` to get pixels.
- **Image in a shape**: `image-scale` is scale-to-fit, scale-to-fill, full-size, stretch or tile.

### Keynote 2 to 5

From libetonyek. The root is `key:presentation`, with a version number such as 2004102100 (version 2), 2005112100 (3), 72007061400 (4) or 92008102400 (5). It has `key:size`, `key:theme-list` and `key:slide-list`. A slide has a `key:page` with `sf:layers`. Each layer has `sf:drawables`: `sf:shape`, `sf:image`, `sf:media`, `sf:line`, `sf:connection-line`, `sf:group`, `sf:tabular-info` for tables, `key:sticky-note`, and references to the title and body fields. Place and size are in `sf:geometry`, the outline in `sf:path`. Styles are in `key:stylesheet`.

### Keynote 6 and later

From libetonyek. The parts are `Index/*.iwa` (perhaps inside `Index.zip`), pictures in `Data/`, and `Metadata/`.

**Blocks.** A `.iwa` file is a list of blocks: one byte, a 24-bit little-endian length, and that many bytes of raw Snappy data. There are no checksums. The raw data start with the unpacked length as a variable-length number. Then come tokens. The low 2 bits of the first byte say which:

| Low bits | Token |
|---|---|
| 0 | plain bytes. Upper 6 bits + 1 = count. If the upper 6 bits are 60 to 63, the count − 1 follows in 1 to 4 bytes, little-endian |
| 1 | copy. Bits 2 to 4 + 4 = count. Bits 5 to 7 are the high bits of the distance, the next byte the low 8 bits |
| 2 | copy. Upper 6 bits + 1 = count. The distance follows in 2 bytes, little-endian |

A copy may overlap the bytes it makes. It cannot reach back beyond its own block.

**Objects.** The unpacked data are a list of objects. Each has a variable-length number with the size of its header, the header, and the data. Header and data are Protocol Buffers messages. In the header, field 1 is the object number. Field 2 can repeat and has the type (1) and the data length (3). Objects refer to each other with a small message whose field 1 is the number.

**Index.** Object 2, in `Index/Metadata.iwa`, lists the parts in field 3: number (1), name (2 or 3), and the objects of other parts that it needs (6). Field 4 lists the pictures: number (1), and file names in `Data/` (3 and 4).

**Way to a slide.** Object 1 is the document.

| Type | Object | Fields |
|---|---|---|
| 1 | document | 2 = presentation |
| 2 | presentation | 4 = slide size (1 width, 2 height); 3 = slide list, direct (1) or several (2) |
| 4 | slide list | 1 = more lists, 2 = slides |
| 5 | slide | 1 style, 5 title, 6 body, 7 objects, 17 master, 27 notes |
| 7 | title or body field | 1 = shape with text, 2 = kind (2 title, 3 body) |
| 2001 | text | 3 = the characters, 5 = paragraph styles with start positions |
| 2011 | shape | 1 = shape: 1 place, 2 style, 3 path; 2 = text |
| 3005 | image | 1 place, 3 style, 5 mask, 9 or 4 size, 11, 12, 13 and 15 picture files |
| 3008 | group | 1 place, 2 objects |
| 3009 | connecting line | like a shape |
| 6000 | table | |

**Place.** Field 1 has position (1: x, y), size (2: width, height), flags (3: bit 2 = mirrored) and angle in degrees (4). Numbers are 32-bit floating point.

**Path**, field 3 of a shape. One of these fields is present: 3 arrow or star, 4 rounded rectangle or polygon, 5 Bézier path, 6 speech bubble, 7 connecting line, 8 editable path.

**Colour**: fields 3 to 6 are red, green, blue and opacity, 0 to 1.

## Open questions and notes

None recorded yet.

## Sources

- [Technical Note TN2067](https://developer.apple.com/library/archive/technotes/tn2002/tn2067.html)
- [Technical Note TN2073](https://developer.apple.com/library/archive/technotes/tn2002/tn2073.html)
- [how it tells the layouts apart](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/EtonyekDocument.cpp)
- [Keynote 2 to 5](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/KEY2Parser.cpp)
- [Keynote 6](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/KEY6Parser.cpp)
- [parts shared by the binary formats](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWAParser.cpp)
- [object index](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWAObjectIndex.cpp)
- [Snappy blocks](https://github.com/LibreOffice/libetonyek/blob/afb28d6c0bf35e79e206a218977227d51cdca3e9/src/lib/IWASnappyStream.cpp)
- [Keynote](http://fileformats.archiveteam.org/wiki/Keynote)
- [iWork](http://fileformats.archiveteam.org/wiki/IWork)
