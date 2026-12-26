---
id: mgmaps-stored-maps
name: "MGMaps stored maps (MGM)"
also_known_as: ["Mobile GMaps", "MyTrails maps"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["mgm"]
mime_types: []
platforms: ["mobile phones"]
developers: ["Nutiteq"]
first_released: "<=2008"
date_basis: "sourced limit: the description of version 3 is dated 28 April 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MGMaps stored maps (MGM)

Maps for the phone program Mobile GMaps, for use without a connection. A map is a folder of files, and each file holds many small PNG or JPEG pictures of 256 × 256 pixels. Later programs such as MyTrails and MapGazer use the format too.

## How to recognise it

The folder has a text file `cache.conf`. The `.mgm` files have no mark of their own. They start with a count of 2 bytes, high byte first.

## Versions and variants

- One tile in each file: the file is a plain PNG or JPEG picture with another ending.
- Many tiles in each file, as described below.
- Tiles made by Microsoft's MapCruncher, under their own names.

## What opens it

| Program | What it does |
|---|---|
| [MapGazer](https://speleotrove.com/mapgazer/) | shows the maps |
| [Mobile Atlas Creator](https://github.com/bh4017/mobac) | writes them, always 64 tiles in a file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Nutiteq: MGMaps Stored Maps format](https://speleotrove.com/mapgazer/files/extras/MGMaps_stored_maps_spec_150408_v1_0.pdf), 2008
- [MapGazer: MGMaps map format](https://speleotrove.com/mapgazer/MGMaps_map_format.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MBTiles](../m/mbtiles.md)

## Technical specification

**Folders.** For each kind of map and each zoom level there is a folder with the name `kind_zoom`. A file in it is called `X_Y.mgm`.

**`cache.conf`.** One setting in each line:

| Setting | Meaning |
|---|---|
| `version` | 3 |
| `tiles_per_file` | a power of 2 |
| `hash_size` | above 1 there is one more level of folders, named (x × 256 + y) modulo this number. The specification allows this only with one tile in each file |
| `center` | latitude, longitude, zoom and kind of the map at the start |
| `format` | `mgmaps` or `mapcruncher` |
| `mapcrunchext` | `png` or `jpg` |

**File with n tiles.** Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of tiles in the file |
| 2 | 6 × n | list of tiles |
| 2 + 6 × n | - | the pictures |

The list always has room for n tiles, also if fewer are there. An entry is x (1 byte), y (1 byte) and the offset where this picture ends (4 bytes), which is where the next one starts. The first picture starts straight after the list.

**Which file.** A file covers a block of tiles. If n is 2 to the power k, the block is 2 to the power (k / 2, rounded down) tiles high, and the rest is its width: for 32 tiles, 8 wide and 4 high. X and Y in the name are the numbers of the tile divided by width and height of the block, rounded down. The remainders are the x and y in the list.

The tiles are numbered as in Google's maps: level 0 is one tile for the whole Earth, and each level doubles both directions.

## Open questions and notes

- MapGazer adds a line `copyright=` to `cache.conf`.
- A program by Nutiteq reads `hash_size` together with the size of the tile in place of 256.

## Sources

- Date: <https://speleotrove.com/mapgazer/files/extras/MGMaps_stored_maps_spec_150408_v1_0.pdf>
- [MOBAC, the writer](https://github.com/bh4017/mobac/blob/4fa99fa8f174b7ce5ef64de6a57efc6f747e2336/src/main/java/mobac/program/atlascreators/MGMaps.java)
- [Nutiteq, a reader](https://github.com/nutiteq/advancedlayers/blob/ea433a7452056042e6eda8d2a71d9442576dae85/src/main/java/com/nutiteq/datasources/raster/MGMFileRasterDataSource.java)
- [Nutiteq: MGMaps Stored Maps format](https://speleotrove.com/mapgazer/files/extras/MGMaps_stored_maps_spec_150408_v1_0.pdf)
- [MapGazer: MGMaps map format](https://speleotrove.com/mapgazer/MGMaps_map_format.html)
