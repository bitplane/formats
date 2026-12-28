---
id: id-tech-6-mega2
name: "Virtual textures of Doom 2016 (.mega2)"
also_known_as: ["megatexture", "id Tech 6 virtual texture"]
kinds: ["texture"]
extensions: ["mega2"]
mime_types: []
platforms: ["Windows"]
developers: ["id Software"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the forum thread that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "original software"]
---

# Virtual textures of Doom 2016 (.mega2)

The textures of the game Doom of 2016, with the engine id Tech 6. One very large picture is cut into small squares, and the game loads only those it needs.

## How to recognise it

The first four bytes are the number `0xA63FBB21`, by the forum thread. The thread does not say in which order the bytes stand. The file has low bytes first, which would give `21 BB 3F A6`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Wraith, by the forum user daemon1 | takes the textures of Doom, Wolfenstein and The Evil Within out, by its author. Its site refuses automated visits, so it was not seen for this page |
| Doom (2016) | the game itself |

No open reader was found.

## Documentation

- [Doom 2016 Mega2 Virtualtexture format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Doom%202016%20Mega2%20Virtualtexture%20format_14679.md), forum thread, July 2016: a template with most of the fields
- [Megatextures research](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Megatextures%20research_16112.md), forum thread, April 2017: how the squares are packed

## Samples

None recorded yet.

## Original software

No unchanged copy of the full game for Windows was found on archive.org. A [test version for the PlayStation 4](https://archive.org/details/EP1003-CUSA00712_00-DOOMBETAPREORDER) of April 2016 is there; whether it has `.mega2` files is not known.

## Related formats

- [Virtual textures of Rage (.pages)](../r/rage-virtual-texture.md): the form of the engine before
- [MegaTexture (.mega)](../d/doom-3-megatexture.md): the oldest form
- [id Tech MD6 animation (bmd6anim)](../i/id-tech-md6-animation.md): animations of the same engine

## Technical specification

From the forum threads; numbers have 4 bytes unless said otherwise.

- Header: signature, perhaps the number of textures, one of unknown use, number of levels, width and height, width and height of a block (the last four twice), one of unknown use, number of levels of the tree, two 8-byte offsets (of the list of data and of the tree), and the two counts that go with them
- For each level of the tree: two unknown numbers, width and height in blocks, start and length in the tree
- The packed squares
- The tree: numbers that point into the list of data
- The list of data: offset and length of each packed square, 8 bytes each

A square has 128 × 128 dots, of which 120 × 120 count. Each begins with `0x0C1E1E1E`. The packing is a changed form of HD Photo, by daemon1, and each texture gives three pictures of four channels.

## Open questions and notes

- The Evil Within, a relative with the same idea, uses a simpler packing (DCT), by the same thread.
- The game also came out for the PlayStation 4, the Xbox One and later the Nintendo Switch. Whether those versions have the same files is not known

## Sources

- [Doom 2016 Mega2 Virtualtexture format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Doom%202016%20Mega2%20Virtualtexture%20format_14679.md)
- [Megatextures research](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Megatextures%20research_16112.md)
- Platforms: [Wikipedia: Doom (2016)](https://en.wikipedia.org/wiki/Doom_%282016_video_game%29)
