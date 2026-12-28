---
id: nemesis-compressed-tiles
name: "Nemesis compressed tiles (Mega Drive)"
also_known_as: ["Nemesis compression"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["nem"]
mime_types: []
platforms: ["Sega Mega Drive"]
developers: ["Sega"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Nemesis compressed tiles (Mega Drive)

Packed tiles for Sega's Mega Drive console. "Nemesis" is the name that people who take games apart gave to the packing; it is made for tiles of 8 by 8 pixels in 16 colours and for nothing else. Their tools keep such data in files named `.nem`.

## How to recognise it

There is no signature. The first word gives the number of tiles in its low 15 bits.

## Versions and variants

The top bit of the first word selects one of two modes: rows stored as they are, or as the difference from the row above.

## What opens it

| Program | What it does |
|---|---|
| [clownnemesis](https://github.com/Clownacy/clownnemesis/tree/7abcddc7e220f33c1e03ccaecb46a0c0323182c8) | packs and unpacks |
| [mdcomp](https://github.com/flamewing/mdcomp) | packs and unpacks this and other packings of the same console |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/mega_drive/nemesis.rs) | draws the tiles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [clownnemesis: decompress.c](https://github.com/Clownacy/clownnemesis/blob/7abcddc7e220f33c1e03ccaecb46a0c0323182c8/decompress.c): a complete unpacker in C

## Samples

None recorded yet.

## Original software

- [Sonic the Hedgehog](https://archive.org/details/sonic1rev1) (Sega, Mega Drive), revision 1
- [Sonic the Hedgehog, prototype](https://archive.org/details/sonic1prototype_bin) (Mega Drive)
- [Sonic the Hedgehog 3](https://archive.org/details/sonic3_bin) (Sega, Mega Drive)

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [Mega Drive tile](../m/mega-drive-tile.md): the tiles after unpacking

## Technical specification

The data unpacks to a row of 4-bit pixels, 64 for each tile.

**Start:** a word, high byte first. Bit 15 is the mode, the other bits are the number of tiles.

**Table of codes:** each code stands for a run of 1 to 8 equal pixels.

- A byte with bit 7 set gives the pixel value for the entries that follow, in its low four bits. FFh ends the table.
- A byte below 80h starts an entry: bits 4 to 6 are the length of the run minus 1, bits 0 to 3 the length of the code in bits (1 to 8). The next byte has the code itself, in its lowest bits.

**Pixels:** a stream of bits, highest bit of each byte first. Codes are read until all pixels are there. The six bits 111111 aren't a code of the table: after them come 3 bits with the length of the run minus 1 and 4 bits with the pixel value. Runs go on from one row into the next.

**Second mode** (bit 15 set): eight pixels, or four bytes, make a row. Each row is combined by exclusive or with the finished row before it, also across the border of two tiles. The first row is combined with zeros, so it stays as it is.

## Open questions and notes

When a run goes beyond the last pixel, clownnemesis treats the file as damaged, while retro-image cuts the run off.

## Sources

- Date: no source
- [retro-image: nemesis.rs](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/mega_drive/nemesis.rs)
- [clownnemesis: decompress.c](https://github.com/Clownacy/clownnemesis/blob/7abcddc7e220f33c1e03ccaecb46a0c0323182c8/decompress.c)
