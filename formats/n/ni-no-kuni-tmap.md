---
id: ni-no-kuni-tmap
name: "Ni no Kuni map picture (TMAP)"
also_known_as: ["TMAP"]
kinds: ["raster", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Level-5"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Ni_no_Kuni:_Dominion_of_the_Dark_Djinn)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["file name ending", "samples", "a second reader"]
---

# Ni no Kuni map picture (TMAP)

Large map pictures of the game Ni no Kuni: Dominion of the Dark Djinn for the Nintendo DS. A map is cut into square pieces, and it has four layers. Each piece is a small picture in a common format.

## How to recognise it

The first four bytes are `TMAP`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/NINOKUNI/NINOKUNI/TMAP.cs) (Windows, C#) | puts the pieces together and shows them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`TMAP.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/NINOKUNI/NINOKUNI/TMAP.cs)

## Samples

None recorded yet.

## Original software

- Ni no Kuni: Dominion of the Dark Djinn

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): the textures inside
- [BMP](../b/bmp.md): the other kind of picture inside

## Technical specification

Numbers have the low byte first and are 4 bytes long.

| Offset | Meaning |
|---|---|
| 0 | `TMAP` |
| 4 | number of pieces in a layer |
| 8 | number of columns |
| 12 | number of rows |
| 16 | offset and size of each piece, for all four layers. Offset 0 means that there is no piece |

A piece is a `BTX0` texture file or a BMP picture. It can be packed with a method that the console has built in: the first byte is then 0x11 for textures and 0x30 for BMP.

Pieces have 64×64 pixels, in the fourth layer 32×32. They are ordered column by column from the left, and each column starts at the bottom.

## Open questions and notes

None recorded yet.

## Sources

- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): the game
- [Wikipedia: Ni no Kuni: Dominion of the Dark Djinn](https://en.wikipedia.org/wiki/Ni_no_Kuni:_Dominion_of_the_Dark_Djinn): maker and year
- [`TMAP.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/NINOKUNI/NINOKUNI/TMAP.cs)
