---
id: nintendo-stripe-image
name: "Nintendo stripe image"
also_known_as: ["stripe image", "stripe image RLE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["NES", "Super NES"]
developers: ["Nintendo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "documentation"]
---

# Nintendo stripe image

A list of short strips of tile numbers that Nintendo's own games copy into the picture memory of the NES, for example to draw a title screen or a line of text. Every strip has a place, a length and its data, which may be packed. A later form serves the Super NES.

## How to recognise it

There is no signature. In the NES form the first two bytes are an address in the picture memory, high byte first.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| NES | lengths of one byte | [NESdev Wiki](https://www.nesdev.org/wiki/Tile_compression) |
| Famicom Disk System | a variant in the console's built-in program, which can also call other lists | the same |
| Super NES | lengths of two bytes, another end mark | the same |

## What opens it

The games read the lists themselves. No program that reads them on a computer was found. Popslide, a library for NES games named by the NESdev Wiki, uses the format inside a game.

## Documentation

- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): tables for both consoles
- [NESdev Wiki: FDS BIOS](https://www.nesdev.org/wiki/FDS_BIOS): the routine `VRAMStructWrite` of the Famicom Disk System, which reads the variant

## Samples

None recorded yet.

## Original software

The lists are inside games. The NESdev Wiki names Nintendo's versions of arcade games and its Mario games. A [collection of Famicom Disk System games](https://archive.org/details/nintendo-famicom-disk-system-champion-collection) has `Super Mario Bros. (JP).fds` and `Super Mario Bros. 2 (JP, Rev 2).fds`.

It was not opened for this page.

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles that the numbers stand for

## Technical specification

A strip is an address, a length and data. Strips follow each other until the end mark.

**NES.** The address has two bytes, high byte first. The length byte *n*:

| Value | Meaning |
|---|---|
| 00h to 3Fh | copy the next *n* + 1 bytes, to the right |
| 40h to 7Fh | write the next byte *n* − 63 times, to the right |
| 80h to BFh | copy the next *n* − 127 bytes, downwards |
| C0h to FFh | write the next byte *n* − 191 times, downwards |

"To the right" raises the address by 1 after each byte, "downwards" by 32, which is one row of tiles. The end mark stands where the next address would start: 00h in early games, any byte from 80h up in later ones.

**Super NES.** The length is a word. Its two highest bits choose the kind, in the same order as above: copy, repeat, copy with steps of 32, repeat with steps of 32. The other 14 bits are the number of bytes minus 1. The end mark is FFh.

## Open questions and notes

The wiki doesn't say in which order the two bytes of the Super NES length stand, nor whether a repeat there writes single bytes or words.

## Sources

- Date: no source
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
- [NESdev Wiki: FDS BIOS](https://www.nesdev.org/wiki/FDS_BIOS)
