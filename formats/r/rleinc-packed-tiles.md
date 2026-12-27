---
id: rleinc-packed-tiles
name: "RLEINC packed tiles"
also_known_as: ["RLEINC", "RLE-INC"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["NES"]
developers: ["Joel Yliluoma"]
first_released: "<=2013"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "date"]
---

# RLEINC packed tiles

A packing for tile numbers and tiles of the NES, written by Joel Yliluoma for a new translation of the game Simon's Quest. Besides runs of one byte it knows runs that count upwards and runs of two bytes in turn, which are common in pictures made of tiles.

## How to recognise it

There is no signature. The data ends with the byte 40h.

## Versions and variants

JRoatch's PBJ is a mixture of a changed RLEINC, the simple mode of [PB53](../p/pb53-tile-compression.md) and a mode for the most common byte.

## What opens it

No program that unpacks these files on a computer was found. The author offers a packer in PHP and an unpacker in the machine language of the console.

## Documentation

- [Joel Yliluoma: nes-ppu_rleinc_v2b.inc](https://bisqwit.iki.fi/src/nes-ppu_rleinc_v2b.inc): the unpacker for the console, with comments
- [Joel Yliluoma: nes-ppu_rleinc_compress.php.txt](https://bisqwit.iki.fi/src/nes-ppu_rleinc_compress.php.txt): the packer
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): a table of the codes

## Samples

The packed data is inside the translated game.

## Original software

- [Simon's Quest in new translations](https://bisqwit.iki.fi/cv2fin/), Joel Yliluoma. His page makes a patch for the game in a chosen language. It advises against the newest version, 2.12.2 of June 2022, which has known problems, and for 2.12.1.1

It was not opened for this page.

## Related formats

- [PB53 and PB8 packed tiles](../p/pb53-tile-compression.md), [Konami packed tiles (NES)](../k/konami-rle-tiles.md), [Tokumaru tile compression](../t/tokumaru-tile-compression.md): other packings for NES tiles

## Technical specification

The data is a list of control bytes *n*, each with its own data:

| Value | Data | Output |
|---|---|---|
| 00h to 3Fh | *n* + 1 bytes | these bytes in reverse order, the last one first |
| 40h | none | end |
| 41h to 7Fh | one byte | *n* − 3Fh bytes; the first is the given one, each further one is higher by 1 |
| 80h to 9Fh | two bytes | *n* − 7Dh bytes, the two in turn, starting with the first |
| A0h to FFh | one byte | the byte 101h − *n* times |

The shortest runs have therefore 2 bytes that count upwards, 3 in turn and 2 equal ones.

## Open questions and notes

The place in the picture memory isn't part of the data; the program gives it.

## Sources

- [Joel Yliluoma: nes-ppu_rleinc_v2b.inc](https://bisqwit.iki.fi/src/nes-ppu_rleinc_v2b.inc)
- [Joel Yliluoma: nes-ppu_rleinc_compress.php.txt](https://bisqwit.iki.fi/src/nes-ppu_rleinc_compress.php.txt)
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
- [Joel Yliluoma: Castlevania II retranslation](https://bisqwit.iki.fi/cv2fin/)
