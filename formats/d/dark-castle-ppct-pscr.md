---
id: dark-castle-ppct-pscr
name: "Dark Castle pictures (PPCT, PSCR, PBLK)"
also_known_as: ["PPCT", "PSCR", "PBLK"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Silicon Beach Software"]
first_released: "1986"
date_basis: "release of Dark Castle"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Dark Castle pictures (PPCT, PSCR, PBLK)

Black and white pictures of the Macintosh games Dark Castle and Beyond Dark Castle. `PSCR` is a whole screen, `PBLK` a block and `PPCT` a set of small pictures of one size, often with masks. All are packed, and the second game has a better packing than the first.

## How to recognise it

Resources of the type `PSCR`, `PBLK` or `PPCT`. There is no signature. In `PPCT` the first 16-bit number shows the packing: from 1000 up it is that of Beyond Dark Castle.

## Versions and variants

| Resource type | Size | Packing |
|---|---|---|
| `PSCR` in Dark Castle | 512 × 342 | first |
| `PSCR` in Beyond Dark Castle | 512 × 342 | second |
| `PBLK` | 128 × 120 | second |
| `PPCT` | in the header | depends on the type number |

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--PSCR-v1`, `--PSCR-v2`, `--PBLK` or `--PPCT` saves the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `DarkCastle-PPCT-PSCR.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DarkCastle-PPCT-PSCR.cc): decoders for all of them, with comments on the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Dark Castle colour pictures (DC2)](../d/dark-castle-dc2.md): the pictures of the colour version

## Technical specification

Numbers have the high byte first. Commands are given in bits, and a capital letter stands for the bits of one value. A pixel is one bit, the leftmost in the highest bit, and 1 is black. There is no padding after a row, since all widths are multiples of 8.

**PSCR, first packing.** 2 bytes that hold a size, a table of 8 single bytes, a table of 128 single bytes, then the commands:

| Command | Meaning |
|---|---|
| `00000000` | copy the next byte |
| `1WWWCCCC` | write byte W of the first table C + 1 times |
| other | write byte number command − 1 of the second table, counted from 0 |

**PSCR and PBLK, second packing.** 2 bytes that hold a size, a table of 8 single bytes, then the commands:

| Command | Meaning |
|---|---|
| `1CCCCXXX` | write byte X of the table C + 1 times |
| `00CCCCCC` | copy the next C + 1 bytes |
| `011XXXCC CCCCCCCC` | write byte X of the table C + 1 times |
| `010CCCCC` | write the next byte C + 1 times |

**PPCT.** A header, then all pictures as one packed stream:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | type |
| 2 | 2 | number of pictures |
| 4 | 2 | width divided by 16 |
| 6 | 2 | height |
| 8 | 6 | unknown |

If the type is 1000 or more, the second packing is used, with its size and table, and the kind of set is the remainder of the type divided by 1000. In the kinds 0, 3 and 9 every picture is followed by its mask, a picture of the same size. Where the mask is white, the pixel is clear.

With a type below 1000 the stream has a packing of its own, with values of 7 bits:

| Command | Meaning |
|---|---|
| `10000000` | end |
| `1VXXXXXX` | write bit V X + 7 times |
| `0VVVVVVV` | write these 7 bits |

If the stream is too short, the rest is white. If it is too long, the rest is dropped.

## Open questions and notes

- The decoder knows the kinds 0 to 9 of `PPCT`, except 5, which it refuses.

## Sources

- Date: [Wikipedia, Dark Castle](https://en.wikipedia.org/wiki/Dark_Castle): Dark Castle 1986, Beyond Dark Castle 1987
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): games and resource types
- [resource_dasm, `DarkCastle-PPCT-PSCR.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DarkCastle-PPCT-PSCR.cc)
