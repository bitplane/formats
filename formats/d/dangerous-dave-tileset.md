---
id: dangerous-dave-tileset
name: "Dangerous Dave tileset"
also_known_as: ["EGADAVE.DAV"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dav"]
mime_types: []
platforms: ["DOS"]
developers: ["John Romero", "Softdisk"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game for DOS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Dangerous Dave tileset

All small pictures of the first Dangerous Dave game for DOS, by John Romero: wall tiles, Dave, his enemies, letters and signs. There are three sets for CGA, EGA and VGA. The EGA set is a file of its own; the other two are packed inside the game's program.

## How to recognise it

There is no signature. The first number is the count of pictures, 158 at most in the open reader. The first offset is then 4 × count + 4.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| EGA | the file `EGADAVE.DAV`, not packed | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Dangerous_Dave_Tileset_Format) |
| CGA | inside `DAVE.EXE`, packed | as above |
| VGA | inside `DAVE.EXE`, packed; the palette is also in the program | as above |

## What opens it

| Program | What it does |
|---|---|
| [gamegraphics.js](https://github.com/camoto-project/gamegraphicsjs/blob/a8452a9663efb49513f9cac443be4f1356250fcc/formats/tls-ddave.js) (Camoto) | reads and writes all three sets |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Dangerous Dave tileset format](https://moddingwiki.shikadi.net/wiki/Dangerous_Dave_Tileset_Format): layout, the three kinds and the mistake in the game's unpacker
- [ModdingWiki: Keen 1-3 RLE compression](https://moddingwiki.shikadi.net/wiki/Keen_1-3_RLE_compression): the packing
- [Just Solve: Dangerous Dave tileset format](http://fileformats.archiveteam.org/wiki/Dangerous_Dave_tileset_format)

## Samples

- [Dangerous Dave](https://archive.org/details/dangerous_dave_1990): `EGADAVE.DAV` in `dangerous_dave.zip`, the set for EGA; the other two are in `DAVE.EXE` (not opened)

## Original software

- [Dangerous Dave](https://archive.org/details/dangerous_dave_1990), John Romero and Softdisk, 1990, for DOS

It was not opened for this page.

## Related formats

- [Dangerous Dave 2 graphics (.DD2)](../d/dangerous-dave-2-graphics.md) and [Dangerous Dave in Copyright Infringement graphics (EGAPICS.DD2)](../d/dangerous-dave-egapics.md): pictures of the later games

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of pictures |
| 4 | 4 each | place of each picture from the start of the unpacked data |

A picture ends where the next one starts.

The first 53 pictures are tiles of 16 × 16 pixels and have no header. All others begin with a 2-byte width and a 2-byte height. ModdingWiki words the rule in another way: a piece of exactly 128 bytes (the size of an EGA tile) has no header.

| Set | Pixels |
|---|---|
| CGA | 2 bits each, the left pixel in the high bits |
| EGA | 4 bit planes for each row, in the order intensity, red, green, blue; the top bit is the left pixel. The width is rounded up to a multiple of 8 |
| VGA | 1 byte each |

Rows run from the top. Dave himself is the only picture with a mask: the mask is another picture of the same size in black and white.

### Packing of the CGA and VGA sets

The packed data begins with the unpacked length in 4 bytes. Then a control byte n follows:

- 128 to 255: the next n − 127 bytes are copied as they are
- 0 to 127: the next byte is repeated n + 3 times

It ends when the unpacked length is there. No window is used.

The game's own unpacker has a mistake. When the place in the output passes 0xFF00 it is brought back to a multiple of 16, so a few bytes are written over. The packed VGA set was made to fit that: a correct unpacker has to throw away one byte after place 0xFF00. The unpacked VGA set has 71,238 bytes.

In the original files some bytes are left over behind the last picture: two in the CGA set and four in the EGA set.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: Dangerous Dave tileset format](https://moddingwiki.shikadi.net/wiki/Dangerous_Dave_Tileset_Format)
- [ModdingWiki: Keen 1-3 RLE compression](https://moddingwiki.shikadi.net/wiki/Keen_1-3_RLE_compression)
- [Just Solve: Dangerous Dave tileset format](http://fileformats.archiveteam.org/wiki/Dangerous_Dave_tileset_format)
- Date: <https://en.wikipedia.org/wiki/Dangerous_Dave>
