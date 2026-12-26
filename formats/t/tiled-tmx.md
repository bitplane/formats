---
id: tiled-tmx
name: "Tiled map and tile set (TMX, TSX)"
also_known_as: ["Tile Map XML", "Tile Set XML"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["tmx", "tsx"]
mime_types: []
platforms: []
developers: ["Tiled"]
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
needs: ["date", "platforms", "samples"]
---

# Tiled map and tile set (TMX, TSX)

Maps for games that are put together from small square pictures. Tiled is a free editor for them, and many game engines read its files. A TMX file is the map. A TSX file is a set of tiles, which several maps can share. Both are XML. The pictures themselves are usually ordinary image files beside them.

## How to recognise it

XML with the outermost element `<map>` (TMX) or `<tileset>` (TSX).

## Versions and variants

- The attribute `version` is the version of the format and follows the versions of Tiled.
- Tiled has a [JSON format](https://doc.mapeditor.org/en/stable/reference/json-map-format/) with the same content.

## What opens it

| Program | What it does |
|---|---|
| [Tiled](https://www.mapeditor.org/) | the editor |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TMX Map Format](https://doc.mapeditor.org/en/stable/reference/tmx-map-format/)
- [Global Tile IDs](https://doc.mapeditor.org/en/stable/reference/global-tile-ids/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TMX texture (Atlus)](../a/atlus-tmx.md): another format with the same ending

## Technical specification

**Map.** `<map>` has the size in tiles (`width`, `height`), the size of a tile in pixels (`tilewidth`, `tileheight`), the direction in which tiles are drawn (`renderorder`, normally `right-down`), and the kind of grid: `orthogonal`, `isometric`, `staggered`, `hexagonal` or `oblique`. Inside come first the tile sets, then the layers from back to front.

| Element | Meaning |
|---|---|
| `<layer>` | tiles in a grid |
| `<objectgroup>` | objects at any place: rectangles, ellipses, points, polygons, texts, or single tiles |
| `<imagelayer>` | one picture |
| `<group>` | layers that belong together |

Layers can have an opacity, a tint, an offset in pixels and a factor for moving at another speed.

**Tile set.** Either one picture that is cut into tiles, or a picture for every tile. For the first kind:

| Attribute | Meaning |
|---|---|
| `tilewidth`, `tileheight` | size of a tile |
| `margin` | pixels around all tiles |
| `spacing` | pixels between two tiles |
| `columns`, `tilecount` | tiles in a row, and all tiles |

`<image>` names the file with `source`. With `trans` one colour is transparent. The picture can also be inside the file, in a `<data>` element. A `<tile>` can have an `<animation>` with frames, each with a tile (`tileid`) and a time in milliseconds.

**Data of a layer.** One number for each place, row by row. The forms are:

| `encoding` | Content |
|---|---|
| none | a `<tile gid="...">` for each place, out of date |
| `csv` | numbers with commas |
| `base64` | numbers of 4 bytes, low byte first, which can be packed before with `gzip`, `zlib` or `zstd` |

Maps without a fixed size have their data in `<chunk>` elements with their own position and size.

**The number.** The highest four bits turn the tile, and the rest is the tile:

| Bit | Meaning |
|---|---|
| `80000000` | mirrored left to right |
| `40000000` | mirrored top to bottom |
| `20000000` | x and y exchanged; done before the other two. In hexagonal maps, turned by 60 degrees |
| `10000000` | in hexagonal maps, turned by 120 degrees. Must be cleared in all others too |

0 is an empty place. Otherwise the tile set is the one with the largest `firstgid` that is not above the number. The number minus `firstgid` is the tile in that set, from 0. `firstgid` is in the map and not in the TSX file.

Tiles that are larger than the grid stick out at the top and at the right.

## Open questions and notes

- This page rests on the makers' own description, as of version 1.12 of Tiled.

## Sources

- Date: no source
- [TMX Map Format](https://doc.mapeditor.org/en/stable/reference/tmx-map-format/)
- [Global Tile IDs](https://doc.mapeditor.org/en/stable/reference/global-tile-ids/)
