---
id: empire-earth-sst
name: "Empire Earth SST texture"
also_known_as: ["SST"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["sst"]
mime_types: []
platforms: ["Windows"]
developers: ["Stainless Steel Studios"]
first_released: "<=2001"
date_basis: "sourced limit: the year Empire Earth came out, from Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "MIME type"]
---

# Empire Earth SST texture

Textures and pictures of the strategy game Empire Earth and of games that use its engine. A small header stands in front of an ordinary picture: TGA, JPEG or DDS. One file can hold the same picture in several sizes, or several tiles.

## How to recognise it

The ending is `.sst`. The first byte is 0 or 1, and there is no text to go by. In files that begin with 1, `DDS ` stands at offset 15.

## Versions and variants

| First byte | Byte 14 | What follows |
|---|---|---|
| 0 | 0 | [TGA](../t/tga.md) |
| 0 | 3 | JPEG (JFIF) |
| 1 | any | one or more [DDS](../d/directdraw-surface.md) pictures, one after another |

## What opens it

| Program | What it does |
|---|---|
| [SST-tool](https://github.com/EE-modders/SST-tool/blob/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/README.md) | takes out all tiles and sizes, and makes new SST files |
| [SST-viewer](https://github.com/EE-modders/SST-viewer/tree/09ae48183314f1d3dc9bd34fdc817fc0ed436e06) | shows SST files |
| EE Studio | older converter; it loses the extra tiles and sizes, as the makers of SST-tool say |

## Documentation

- [SST-tool, `SST.py`](https://github.com/EE-modders/SST-tool/blob/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/src/lib/SST.py): the header and the three kinds of content
- [SST-tool, README](https://github.com/EE-modders/SST-tool/blob/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/README.md): the games it was made for: Empire Earth, its demo and beta, The Art of Conquest, and Empires: Dawn of the Modern World

## Samples

- [Test files of SST-tool](https://github.com/EE-modders/SST-tool/tree/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/src/testing)

## Original software

- [Empire Earth: The Art of Conquest](https://archive.org/details/eeaocexp) (2002), the add-on; needs the first game

## Related formats

- [TGA](../t/tga.md) and [DirectDraw Surface](../d/directdraw-surface.md): the pictures inside

## Technical specification

From SST-tool. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind, 0 or 1 |
| 1 | 1 | number of sizes |
| 2 | 1 | number of tiles |
| 3 | 3 | zero |
| 6 | 4 | width |
| 10 | 4 | height |
| 14 | 1 | 0 or 3, see above |
| 15 | | the picture |

## Open questions and notes

- Children of the Nile also has textures with the ending `.sst`, say lists of file endings. Its engine, Titan 2.0, is a later version of the one in Empire Earth ([Wikipedia](https://en.wikipedia.org/wiki/Children_of_the_Nile)). Whether the files are built the same way wasn't checked. There is a [demo of the game](https://archive.org/details/ChildrenOfTheNile).

## Sources

- [Wikipedia: Empire Earth](https://en.wikipedia.org/wiki/Empire_Earth_(video_game)): year, maker and engine
- [Wikipedia: Children of the Nile](https://en.wikipedia.org/wiki/Children_of_the_Nile): engine
- [SST-tool, `SST.py`](https://github.com/EE-modders/SST-tool/blob/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/src/lib/SST.py)
- [SST-tool, README](https://github.com/EE-modders/SST-tool/blob/1b5fae9efad9a275dcae05b7be0bf235e3ddfedb/README.md)
