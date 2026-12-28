---
id: cotton-club-lmg
name: "Cotton Club LMG picture"
also_known_as: ["LMG"]
kinds: ["raster"]
extensions: ["lmg"]
mime_types: []
platforms: ["Windows"]
developers: ["Cotton Club"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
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

# Cotton Club LMG picture

A picture of the visual novel maker Cotton Club. It holds a JPEG file, plain pixels, or pixels with opacity packed with runs. The content is scrambled with the name of the file.

## How to recognise it

The file starts with `LMG` and a byte 1, 2 or 3.

## Versions and variants

| Fourth byte | Content |
|---|---|
| 1 | plain pixels: blue, green, red |
| 2 | pixels with opacity, packed |
| 3 | a JPEG file |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three; the file must keep its name |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/CottonClub/ImageLMG.cs): header, scrambling and unpacking

## Samples

None recorded yet.

## Original software

- [Kureuta](https://archive.org/details/20230309_20230309_0844), Cotton Club, a CD, for Windows. Whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the content of kind 3

## Technical specification

All numbers have the low byte first. At offset 4 come width and height with 4 bytes each. The scrambled content starts at offset 12.

**Scrambling.** XOR all letters of the file name together, with the ending and in lower case. This is the first key. XOR each byte with the key. The next key is the byte as it stands in the file. So a wrong name only spoils the first byte.

**Kind 2.** The pixels come as runs. Each starts with a byte for the opacity:

- 255: a 2-byte count and that many pixels of blue, green, red.
- 0: a 2-byte count of clear pixels, with nothing behind it.
- Other: a 1-byte count. The first pixel has blue, green, red and takes the opacity just read. Every further one has 4 bytes: opacity, blue, green, red.

If a count is 0, add 65,535 (or 255 for the 1-byte count) and read the next count. The top row comes first.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageLMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/CottonClub/ImageLMG.cs)
