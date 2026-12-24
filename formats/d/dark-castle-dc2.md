---
id: dark-castle-dc2
name: "Dark Castle colour pictures (DC2)"
also_known_as: ["DC2"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Delta Tao Software"]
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

# Dark Castle colour pictures (DC2)

Pictures of the colour version of the Macintosh game Dark Castle. Each picture brings its own small colour table. After that comes a stream of bits with eight commands, made to save every bit it can. The black and white game uses [other formats](../d/dark-castle-ppct-pscr.md).

## How to recognise it

There is no signature. The pictures are in the file `DC Data` of the game. The first two 16-bit numbers are height and width, and the byte at 4 is the number of bits for a colour number, 8 at most.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite --DC2` saves a picture that was taken out of `DC Data` first. The README tells how |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `DarkCastle-DC2.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DarkCastle-DC2.cc): the decoder, with a comment for each command

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Dark Castle pictures (PPCT, PSCR, PBLK)](../d/dark-castle-ppct-pscr.md): the pictures of the black and white games

## Technical specification

Numbers have the high byte first, and bits are read from the highest.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | width |
| 4 | 1 | b, bits for a colour number |
| 5 | 2 | unknown |
| 7 | 1 | the game makes a mask if this is set |
| 8 | | stream of bits |

**Colours.** The stream starts with 2^b − 2 colours of 16 bits each: an unused bit, then 5 bits each for red, green and blue. They are the colours 1 to 2^b − 2. Colour 0 and the last colour aren't stored. Colour 0 is clear.

**Size of a count.** A count has 7 bits in wide pictures and fewer in narrow ones. Start with 7 bits and the limit 128. As long as there are more than 3 bits and the limit isn't below the width, take one bit away and halve the limit.

**Commands.** 3 bits each. n is a count + 1, c a colour number with b bits. The pixels run row by row from the top left, across the ends of rows, until the picture is full.

| Command | Data | Pixels |
|---|---|---|
| 0 | count | n times colour 0 |
| 1 | count, c | n times c |
| 2 | count, two colours, then n − 1 single bits | the first colour, then the one that each bit picks |
| 3 | count, four colours, then n − 1 times 2 bits | the first colour, then the one that each 2 bits pick |
| 4 | c | one pixel |
| 5 | two c | two pixels |
| 6 | three c | three pixels |
| 7 | count, n times c | n pixels |

## Open questions and notes

- A comment in the decoder says that colour 0 is black and the last one clear. The code does the opposite: it writes colour 0 as clear and the last one as black. Which is right wasn't tested.

## Sources

- Date: no source
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): where the pictures are
- [resource_dasm, `DarkCastle-DC2.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/DarkCastle-DC2.cc)
