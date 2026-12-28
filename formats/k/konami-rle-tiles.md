---
id: konami-rle-tiles
name: "Konami packed tiles (NES)"
also_known_as: ["Konami RLE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["NES", "Famicom Disk System"]
developers: ["Konami"]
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
needs: ["date", "samples", "documentation"]
---

# Konami packed tiles (NES)

A simple packing that Konami used for the tiles of several NES games.

## How to recognise it

There is no signature. The data ends with FFh.

## Versions and variants

According to the NESdev Wiki, Blades of Steel uses a part of the codes and gives one of them another meaning: a jump to a new place in the picture memory.

## What opens it

| Program | What it does |
|---|---|
| [GraveyardDuck](https://github.com/fo-fo/graveyardduck/blob/c8a7c723a9608084cbab9c0c2d1a57309bb24184/graveduck.py) | packs and unpacks, from any place in a file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): a table of the codes
- [GraveyardDuck: graveduck.py](https://github.com/fo-fo/graveyardduck/blob/c8a7c723a9608084cbab9c0c2d1a57309bb24184/graveduck.py): a packer and unpacker in Python, 2012 to 2013

## Samples

None recorded yet.

## Original software

- [Konami NES and Famicom Disk System games](https://archive.org/details/konami-nes-and-famicom-disk-system-games): a collection of single games. The NESdev Wiki names Contra (USA), the Japanese Simon's Quest and Blades of Steel for this packing, and all three are in it

It was not opened for this page.

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles after unpacking
- [PB53 and PB8 packed tiles](../p/pb53-tile-compression.md), [RLEINC packed tiles](../r/rleinc-packed-tiles.md), [Tokumaru tile compression](../t/tokumaru-tile-compression.md): other packings for NES tiles

## Technical specification

The data is a list of control bytes *n*:

| Value | Meaning |
|---|---|
| 00h to 7Fh | write the next byte *n* times |
| 80h | see the notes |
| 81h to FEh | copy the next *n* − 128 bytes |
| FFh | end |

Nothing is added to the counts.

## Open questions and notes

The two sources disagree about 80h. The NESdev Wiki counts it with the repeats, so it writes the next byte 128 times. GraveyardDuck copies the next 256 bytes; its change log calls it a special code for blocks that can't be packed.

## Sources

- Date: no source
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
- [GraveyardDuck: graveduck.py](https://github.com/fo-fo/graveyardduck/blob/c8a7c723a9608084cbab9c0c2d1a57309bb24184/graveduck.py)
