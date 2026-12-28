---
id: infinity-engine-wed
name: "Infinity Engine WED area layout"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["wed"]
mime_types: []
platforms: ["any"]
developers: ["BioWare"]
first_released: "<=1998"
date_basis: "sourced limit: Baldur's Gate, the first game of the engine"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# Infinity Engine WED area layout

The plan of an area in Baldur's Gate and the other games of the Infinity Engine. It says which tile of the [TIS](../i/infinity-engine-tis.md) tile set stands where. It also holds the doors, and outlines of walls behind which a figure is hidden. The pictures themselves are not in the file.

## How to recognise it

The file starts with `WED V1.3`. The extension is `.wed`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Near Infinity](https://github.com/NearInfinityBrowser/NearInfinity) | browser and editor for the games' files (Java) |

## Documentation

- [IESDP: WED](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/wed_v1.3.htm), by the players' community: all fields

## Samples

None recorded yet.

## Original software

- [Baldur's Gate](https://archive.org/details/Baldurs_Gate_Packard_Bell_DVD_CD-DVD-625-PBFIS_Bioware_1998) (1998), a DVD that came with Packard Bell computers. It was not opened for this page.

## Related formats

- [Infinity Engine TIS](../i/infinity-engine-tis.md): the tiles
- [Infinity Engine MOS](../i/infinity-engine-mos.md): large pictures in the same games

## Technical specification

From the IESDP. Numbers have the low byte first. The header has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `WED ` |
| 4 | 4 | `V1.3` |
| 8 | 4 | number of layers, with the base |
| 12 | 4 | number of doors |
| 16 | 4 | place of the layers |
| 20 | 4 | place of the second header |
| 24 | 4 | place of the doors |
| 28 | 4 | place of the list of tiles that doors change |

Each layer has 24 bytes: width and height in tiles (2 bytes each), name of the tile set (8), number of tiles (2), kind of movement (2), place of the tile map (4) and place of the list of tile numbers (4).

The area is a grid of tiles of 64 by 64 pixels, from the top left. The tile map has a record for each place. It gives the first entry in the list of tile numbers and how many entries belong to it. It also gives a second tile, for example for a closed door, and a byte of flags that says which of the layers 1 to 7 are drawn on top. The numbers in the list are those of the tile set.

The second header leads to the outlines: their number, their corners, and a table that says which of them lie in which part of the area.

## Open questions and notes

None recorded yet.

## Sources

- [IESDP: WED](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/wed_v1.3.htm)
- Date: [Baldur's Gate](https://en.wikipedia.org/wiki/Baldur's_Gate_(video_game)), Wikipedia
