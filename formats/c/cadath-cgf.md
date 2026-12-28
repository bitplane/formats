---
id: cadath-cgf
name: "Cadath CGF"
also_known_as: []
kinds: ["raster"]
extensions: ["cgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Cadath"]
first_released: "<=2003"
date_basis: "sourced limit: the year of [DA Pantsu!!](https://archive.org/details/da-pantsu), a game of this maker"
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

# Cadath CGF

Pictures with 24 or 32 bits a pixel from visual novels by the Japanese maker Cadath. The colour channels are packed one by one.

## How to recognise it

Starts with `CGF` and the byte 1A hex. Bytes 4 and 5 are the way of packing (1 to 3) and the bits a pixel (24 or 32).

## Versions and variants

| Method | Packing of a channel |
|---|---|
| 1 | zlib, then scrambled |
| 2 | runs of equal bytes |
| 3 | zlib over differences |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three methods |
| [GameEngineTools](https://github.com/rewjx/GameEngineTools) | turns a picture into a CGF file with method 1 or 3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cadath/ImageCGF.cs): a reader for the whole format
- [GameEngineTools, `ImageCGF.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/Cadath/ImageCgf/ImageCGF.cs): a writer for methods 1 and 3, with a remark on the first number of a channel

## Samples

None recorded yet.

## Original software

- [DA Pantsu!!](https://archive.org/details/da-pantsu), Cadath, January 2003, two discs, for Windows, a visual novel for adults. GARbro's list names it as a game with pictures of this maker

It was not opened for this page.

## Related formats

- [Cadath KGF](../c/cadath-kgf.md): the other picture format of this maker

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CGF`, 1A hex |
| 4 | 1 | method |
| 5 | 1 | bits a pixel: 24 or 32 |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | | the channels blue, green, red and, with 32 bits, alpha |

A channel starts with 4 bytes that give the length of what follows. Then come 4 bytes and the packed data. Unpacked, a channel has one byte a pixel, with the top row first.

- **Method 1:** a zlib stream that is scrambled, together with the 4 bytes before it. A key begins with a start value. For each 4 bytes, taken as a little-endian number, the key is first turned left by 3 bits, then laid over the data with XOR; after that the start value is added to it, for the next 4 bytes. The start value is 3977141B (hex) in all files.
- **Method 2:** plain bytes. When a byte equals the one before it, the next byte says how many more of them follow. The byte before the first is taken as 0.
- **Method 3:** a zlib stream. Each unpacked byte is joined with the byte before it by XOR.

## Open questions and notes

- GARbro takes the 4 bytes before the packed data as the unpacked size. GameEngineTools calls them a checksum that the game doesn't look at.

## Sources

- Date: the year of [DA Pantsu!!](https://archive.org/details/da-pantsu), a game of this maker
- [GARbro, `ImageCGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cadath/ImageCGF.cs)
- [GameEngineTools, `ImageCGF.cs`](https://github.com/rewjx/GameEngineTools/blob/c69598f9220b7c764dcfdded865d1c7cd5c5e031/Cadath/ImageCgf/ImageCGF.cs)
