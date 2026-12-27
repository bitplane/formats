---
id: patton-kun-rle-tiles
name: "Bakutoushi Patton-kun packed tiles"
also_known_as: ["Bakutoushi Patton-kun RLE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Famicom Disk System"]
developers: ["Soft Pro International"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "documentation", "date"]
---

# Bakutoushi Patton-kun packed tiles

A packing for tiles and program code in one game for the Famicom Disk System, Bakutoushi Patton-kun. Soft Pro International made and published it in 1988. Unlike most simple packings it can repeat groups of several bytes.

## How to recognise it

There is no signature. The data ends with a byte from A0h to BFh.

## Versions and variants

None recorded yet.

## What opens it

The game itself unpacks the data. The NESdev Wiki links to a forum thread with unpackers in C and Python; the thread wasn't read, because its site refuses automated readers.

## Documentation

- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): a table of the codes

## Samples

The packed data is inside the game.

## Original software

- `Bakutoushi Patton-kun (JP).fds` in a [collection of Famicom Disk System games](https://archive.org/details/nintendo-famicom-disk-system-champion-collection) at the Internet Archive. It was not opened for this page.

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles after unpacking
- [Konami packed tiles (NES)](../k/konami-rle-tiles.md), [PB53 and PB8 packed tiles](../p/pb53-tile-compression.md): other packings for NES tiles

## Technical specification

Each control byte has a number *C* in its highest three bits and a number *n* in the other five:

| *C* | Meaning |
|---|---|
| 0 | copy the next *n* + 1 bytes |
| 1, 2 | write the next *C* bytes *n* + 1 times |
| 3, 4, 6, 7 | write the next *C* + 1 bytes *n* + 1 times |
| 5 | end |

So a group has 1, 2, 4, 5, 7 or 8 bytes.

## Open questions and notes

The table comes from the wiki alone. One search found no other description.

## Sources

- Date: <https://en.wikipedia.org/wiki/List_of_Famicom_Disk_System_games>, also for the maker
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
- [Collection of Famicom Disk System games](https://archive.org/details/nintendo-famicom-disk-system-champion-collection): list of files
