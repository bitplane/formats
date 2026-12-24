---
id: deep-zoom-image
name: "Deep Zoom Image"
also_known_as: ["DZI", "Deep Zoom Collection", "Seadragon image"]
kinds: ["raster image"]
extensions: ["dzi", "dzc", "xml"]
mime_types: []
platforms: []
developers: ["Seadragon Software", "Microsoft"]
first_released: "<=2008"
date_basis: "sourced limit: Wikipedia"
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

# Deep Zoom Image

A way to put a very large picture on a web server so that a viewer can load just the part and the size it needs. The picture is cut into small square tiles in a series of sizes, each half as large as the next. A small XML file describes them. Microsoft made it for Silverlight; free viewers such as OpenSeadragon use it to this day.

## How to recognise it

The `.dzi` file is an XML file whose main element is `Image`, or `Collection` for a set of pictures, with the namespace `http://schemas.microsoft.com/deepzoom/2008`. It can also have the ending `.xml`. The tiles are in a folder beside it that has the same name with `_files` at the end.

## Versions and variants

- **Image:** one picture. It can be sparse: a list of rectangles then says where there are pixels, and up to which size.
- **Collection** (`.dzc`): many pictures, with small versions of several pictures sharing one tile.

## What opens it

| Program | What it does |
|---|---|
| [OpenSeadragon](https://openseadragon.github.io/) | shows single images in a web browser, but not collections |
| [deepzoom.py](https://github.com/openzoom/deepzoom.py) | makes images and collections, in Python |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Deep Zoom File Format Overview](https://learn.microsoft.com/en-us/previous-versions/windows/silverlight/dotnet-windows-silverlight/cc645077(v=vs.95)), Microsoft
- [Deep Zoom Schema Reference](https://learn.microsoft.com/en-us/previous-versions/windows/silverlight/dotnet-windows-silverlight/cc645022(v=vs.95)), Microsoft: all elements of the XML file
- [dzitilesource.js](https://github.com/openseadragon/openseadragon/blob/07f5034a6d6846bf6d1847e9850c9410aafee98d/src/dzitilesource.js), OpenSeadragon's reader
- [deepzoom/__init__.py](https://github.com/openzoom/deepzoom.py/blob/3d510c2d01d46e062916a2d4085e4035dfcbc3d3/deepzoom/__init__.py), deepzoom.py's writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md): the usual formats of the tiles
- [Zoomify PFF](../z/zoomify-pff.md) and [Zoomify ZIF](../z/zoomify-zif.md): another maker's tiled pictures for the web

## Technical specification

**XML file of an image**

| Element | Attributes | Meaning |
|---|---|---|
| `Image` | `TileSize`, `Overlap`, `Format` | side of a tile in pixels; pixels that a tile shares with its neighbours; ending of the tile files, such as `jpg` |
| `Size` | `Width`, `Height` | size of the full picture |
| `DisplayRects`, `DisplayRect` | `MinLevel`, `MaxLevel` | optional: levels at which a rectangle has pixels |
| `Rect` | `X`, `Y`, `Width`, `Height` | the rectangle |

The tile size of an image needn't be a power of two. deepzoom.py uses 254 with an overlap of 1.

**Levels.** Level 0 is one pixel. Each level is twice as wide and high as the one before, and the last one is the full picture. With *n* the longer side in pixels, the last level has the number log2(*n*), rounded up. Working down from the full picture, sizes are halved and rounded up.

**Tiles.** The tile in column *c* and row *r* of a level is the file `<name>_files/<level>/<c>_<r>.<format>`, both counted from 0 at the top left. The overlap is added on each side where there is a neighbour. A tile in the first column therefore has none on its left, and an inner tile is `TileSize` plus twice `Overlap` wide. Tiles at the right and lower edge can be smaller.

**XML file of a collection**

| Element | Attributes | Meaning |
|---|---|---|
| `Collection` | `MaxLevel`, `TileSize`, `Format`, `Quality`, `NextItemId` | highest level that has shared tiles; side of a tile, a power of two; ending; quality from 0 to 1; number for the next item |
| `Items`, `I` | `N`, `Id`, `Source`, `IsPath`, `Type` | place in the shared tiles; any number the maker likes; path of the item's own `.dzi` file; the last two are always the default |
| `Size` | `Width`, `Height` | size of the item |
| `Viewport` | `Width`, `X`, `Y` | optional: the part that is shown |

The highest level is at most log2 of the tile size. The number `N` is a Morton number: its even bits (the lowest is bit 0) make the column and its odd bits the row in a grid of the small pictures. Number 5 is in column 3, row 0. At a level where a small picture takes 2^level pixels, a tile holds `TileSize` / 2^level of them in each direction.

## Open questions and notes

- OpenSeadragon also accepts the namespace with the year 2009.

## Sources

- Date: [Wikipedia: Deep Zoom](https://en.wikipedia.org/wiki/Deep_Zoom), shown in March 2008
- [Deep Zoom File Format Overview](https://learn.microsoft.com/en-us/previous-versions/windows/silverlight/dotnet-windows-silverlight/cc645077(v=vs.95))
- [Deep Zoom Schema Reference](https://learn.microsoft.com/en-us/previous-versions/windows/silverlight/dotnet-windows-silverlight/cc645022(v=vs.95))
- [dzitilesource.js](https://github.com/openseadragon/openseadragon/blob/07f5034a6d6846bf6d1847e9850c9410aafee98d/src/dzitilesource.js)
- [deepzoom/__init__.py](https://github.com/openzoom/deepzoom.py/blob/3d510c2d01d46e062916a2d4085e4035dfcbc3d3/deepzoom/__init__.py)
