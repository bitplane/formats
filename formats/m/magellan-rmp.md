---
id: magellan-rmp
name: "Magellan raster map (RMP)"
also_known_as: ["RMP"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["rmp"]
mime_types: []
platforms: ["GPS devices", "Windows"]
developers: ["Magellan"]
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.7 of 5 February 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Magellan raster map (RMP)

Picture maps for GPS receivers by Magellan, such as the Triton and some eXplorist models, and for the program VantagePoint. An RMP file is a container. It holds JPEG tiles of 256 × 256 pixels, a search tree that says where each tile lies, and some small text and icon files.

## How to recognise it

There is no signature at the start. The first two numbers, each of 4 bytes with the low byte first, are the same: the number of files inside. The word `MAGELLAN` stands behind the list of files.

## Versions and variants

Maps made by the programs below hold up to 80 tiles in a block of the tree. Other maps have 70, according to one of the tools of geotiff2rmp.

## What opens it

| Program | What it does |
|---|---|
| [geotiff2rmp](https://github.com/bazuchan/geotiff2rmp) (Python, open source) | writes the maps, and has small programs that unpack them |
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- geotiff2rmp, [`geotiff2rmp.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/geotiff2rmp.py), [`debug/unpackrmp.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/unpackrmp.py), [`debug/tlm2text.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/tlm2text.py) and [`debug/unpacka00.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/unpacka00.py)
- Mobile Atlas Creator, [`MagellanRmp.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/MagellanRmp.java) and the files in `impl/rmp`

geotiff2rmp says that it builds on an older program, RMPCreator, which wasn't opened for this page.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Magellan" with MapSend, Topo and RMP. The maker's [support page of 2008](https://web.archive.org/web/20081230162434/http://www.magellangps.com/support/) tells owners to install VantagePoint. Its download was not found there or in the web archive.

## Related formats

- [Magellan BLX](../m/magellan-blx.md): heights of the ground for Magellan maps
- [Magellan map (IMI)](../m/magellan-imi.md): vector maps for the same devices

## Technical specification

All numbers are stored low byte first unless noted.

**Container:**

| Bytes | Meaning |
|---|---|
| 4 | number of files |
| 4 | the same again |
| 24 per file | name (9 bytes, filled with zeros), ending (7 bytes), place (4), length (4) |
| 2 | checksum: all 16-bit words before it combined with exclusive or |
| 30 | `MAGELLAN`, filled with zeros |

Then come the files, each filled up to an even length. At the end stands `MAGELLAN` once more, with a checksum of everything after the list. geotiff2rmp writes fixed bytes in place of both checksums.

**Files inside:**

| File | Contents |
|---|---|
| `rmp.ini` | text: the line `[T_Layers]`, then the names of the layers as `0=name` |
| `name.a00` | the tiles of a layer: their number (4), then for each tile its length (4) and a JPEG file |
| `name.tlm` | where the tiles of the layer lie |
| `bmp2bit.ics`, `bmp4bit.ics` | icons |
| `cvg_map.msf` | text about the map: name, maker, version, number of layers |
| `cprt_txt.txt` | copyright notice |

geotiff2rmp writes all of them.

**Header of a `.tlm` file:**

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 4 | 1 |
| 4 | 4 | number of tiles |
| 8 | 2 + 2 | size of a tile, 256 and 256 |
| 12 | 4 | 1 |
| 16 | 8 | height of a tile in degrees (floating point, like the next five) |
| 24 | 8 | width of a tile in degrees |
| 32 | 8 × 4 | left, top, right and bottom edge |
| 0x98 | 2 | 256 |
| 0x9C | 4 | size of the file |
| 0x100 | 4 | 1 |
| 0x104 | 4 | 99, the number of entries in a block |
| 0x108 | 4 | place of the top block of the tree |

Latitudes have the opposite sign: north is negative. Places in this file count from 0x100. The blocks begin at 0x105C and have 1,992 bytes each.

**A block of the tree:**

| Bytes | Meaning |
|---|---|
| 4 | number of tiles in this block and the blocks below it |
| 2 | number of tiles in this block |
| 2 | 1 if there are no blocks below, otherwise 0 |
| 99 × 16 | entries: x, y, 0 and the place in the `.a00` file, 4 bytes each |
| 4 | place of the block before the first entry |
| 99 × 4 | places of the blocks after each entry |

The entries are sorted by x and then by y. If all tiles fit in one block, that is all. Otherwise the first block has the first tiles, the second is the top block and holds the tiles that lie between two other blocks, and the rest follow. Two empty blocks end the file.

**Numbers of the tiles.** x = (longitude + 180) / width of a tile and y = (90 − latitude) / height of a tile, rounded down. The map has plain degrees on both axes, WGS84.

## Open questions and notes

None recorded yet.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [OpenStreetMap wiki: RMP Creator](https://wiki.openstreetmap.org/wiki/RMP_Creator)
- [`geotiff2rmp.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/geotiff2rmp.py)
- [`debug/unpackrmp.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/unpackrmp.py)
- [`debug/tlm2text.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/tlm2text.py)
- [`debug/unpacka00.py`](https://github.com/bazuchan/geotiff2rmp/blob/39b2cf583baad50afb37da5497433730472b0e6b/debug/unpacka00.py)
- [`MagellanRmp.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/MagellanRmp.java)
