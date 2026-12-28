---
id: tokumaru-tile-compression
name: "Tokumaru tile compression"
also_known_as: ["Tokumaru", "Codemasters tile compression"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["NES"]
developers: ["Tokumaru"]
first_released: "<=2016"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Tokumaru tile compression

A strong packing for the tiles of the NES. It comes from Tokumaru, a member of the NESdev forum, who improved a scheme that Codemasters used in its games. It guesses each pixel from the one to its left, using a table of which colours may follow which.

## How to recognise it

There is no signature. The first byte is the number of tiles.

## Versions and variants

The older scheme of Codemasters differs in how the tables change. The NESdev Wiki doesn't give its details.

## What opens it

| Program | What it does |
|---|---|
| [tokumaru](https://bisqwit.iki.fi/source/tokumaru.html) | Joel Yliluoma's program packs and unpacks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): the full scheme
- [Joel Yliluoma: Tokumaru compressor](https://bisqwit.iki.fi/source/tokumaru.html): his own version of 2016, with source

## Samples

None recorded yet.

## Original software

Not found. Tokumaru gave out his program in a topic of the NESdev forum, which refuses automated readers. Joel Yliluoma's [tokumaru](https://bisqwit.iki.fi/source/tokumaru.html) (1.0.0 of 2 May 2016 to 1.3.0 of 5 May 2016, with source) is a second program, made after it.

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles after unpacking
- [PB53 and PB8 packed tiles](../p/pb53-tile-compression.md), [Konami packed tiles (NES)](../k/konami-rle-tiles.md), [RLEINC packed tiles](../r/rleinc-packed-tiles.md): other packings for NES tiles

## Technical specification

The first byte is the number of tiles, 256 at most. After it comes a stream of bits in blocks. Each block has a table and one or more tiles.

**Table.** One entry for each colour, in the order 3, 2, 1, 0:

1. Two bits: how many other colours may follow this colour *n*, 0 to 3.
2. If that isn't 0, a main colour *a*: bit 0 stands for the lowest colour other than *n*, bits 10 for the next one, bits 11 for the highest.

With *b* and *c* as the two colours that are neither *n* nor *a*, the lower one first, the list of followers is: *a* alone for a count of 1; *b*, *c* for 2; *a*, *b*, *c* for 3.

**Tile.** Eight rows from the top. A row starts with one bit: 1 repeats the row before, and nothing else follows. At the start of a block the row before counts as all zeros; between tiles of one block it is kept. After a 0 come eight pixels from the left. The first is stored in two bits. For each of the others, with *c* as the colour to its left:

| Followers of *c* | Bits | Pixel |
|---|---|---|
| 0 | none | *c* |
| 1 to 3 | 1 | *c* |
| 1 | 0 | the follower |
| 2 | 00, 01 | the first or second follower |
| 3 | 00, 010, 011 | the first, second or third follower |

After each tile but the last comes one bit: 1 starts a new block with a new table, 0 goes on with the next tile.

## Open questions and notes

The wiki doesn't say in which order the bits of a byte are used.

## Sources

- Date: <https://bisqwit.iki.fi/source/tokumaru.html>
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
- [Joel Yliluoma: Tokumaru compressor](https://bisqwit.iki.fi/source/tokumaru.html)
