---
id: daikatana-wal
name: "Daikatana WAL"
also_known_as: []
kinds: ["texture"]
extensions: ["wal"]
mime_types: []
platforms: []
developers: ["Ion Storm"]
first_released: "2000"
date_basis: "sourced limit: the year of the game"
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

# Daikatana WAL

Wall and skin textures from the game Daikatana, which was built on the Quake II engine. The format is that game's [`.wal`](../q/quake-2-texture.md) with changes: each file has its own palette and more reduced copies of the picture.

## How to recognise it

The first byte is 3. A Quake II `.wal` begins with the texture's name instead, so its first byte is a printable character. Both use the extension `.wal`.

## Versions and variants

No other versions were found. SiN uses a third relative, [`.swl`](../d/daikatana-sin-texture.md).

## What opens it

| Program | What it does |
|---|---|
| [wal-tools](https://github.com/RaZeR-RBI/wal-tools) (open source) | reads and writes; supports the Quake II and the Daikatana form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Daniel Gibson: description of the .wal format as used in Daikatana](https://gist.github.com/DanielGibson/a53c74b10ddd0a1f3d6ab42909d5b7e1)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Quake II WAL](../q/quake-2-texture.md): the format it grew from
- [Daikatana / SiN texture](../d/daikatana-sin-texture.md)

## Technical specification

From Daniel Gibson's description. Numbers are 32-bit with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | version, 3 |
| 1 | 3 | filler, to be skipped |
| 4 | 32 | name |
| 36 | 4 and 4 | width and height |
| 44 | 9 × 4 | positions of nine pictures, each half as wide and high as the one before |
| 80 | 32 | name of the next picture in an animation |
| 112 | 4 and 4 | flags and contents |
| 120 | 768 | palette, 256 colours in RGB |
| 888 | 4 | value |

Pixels are 8-bit palette numbers.

## Open questions and notes

The game uses the palette in the file only for skins. The other textures of a level share one palette, from the file `colormap.bmp` in the folder that the level names.

## Sources

- Date: <https://en.wikipedia.org/wiki/Daikatana> (the game came out in 2000)
- <https://gist.github.com/DanielGibson/a53c74b10ddd0a1f3d6ab42909d5b7e1> (the offsets were added up from the structure printed there)
- <https://github.com/RaZeR-RBI/wal-tools>
