---
id: dark-forces-cmp
name: "Dark Forces CMP"
also_known_as: ["colour map"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cmp"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["LucasArts"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Dark Forces CMP

A table that tells the game Dark Forces (1995) which colour of the palette to draw in weaker light. Each level has one next to its palette.

## How to recognise it

There is no signature. By the layout below the file has 8,320 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The game itself | the original program |
| [The Force Engine](https://github.com/TheForceEngine/TheForceEngine/blob/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/TFE_Asset/colormapAsset.cpp) (open source) | a new engine for the game; also makes new tables out of a palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DF Specs: CMP files](https://bitcores.neocities.org/df_specs/s_cmp.htm), written by fans of the game

## Samples

None recorded yet.

## Original software

- [Star Wars: Dark Forces](https://archive.org/details/Star_Wars_-_Dark_Forces_1995_LucasArts_K-4984) (LucasArts, 1995) for DOS, the CD
- [Star Wars: Dark Forces, a German demo](https://archive.org/details/dfdemo_g) (January 1995)

## Related formats

- [Dark Forces BM](../d/dark-forces-bm.md): the textures
- [Dark Forces WAX sprite](../d/dark-forces-wax.md): the sprites

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 256 × 32 | for each strength of light 256 bytes: the palette number to draw for each colour |
| 8192 | 128 | strength of the headlight by distance, nearest first |

So the colour to draw is the byte at 256 × light + colour.

In the last part 0 is the brightest and 0x1F the darkest light. Values from 0x20 to 0x27 also switch off the light of a shot.

## Open questions and notes

- The fans' document doesn't give the number of light strengths. The Force Engine uses 32 too.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Wars:_Dark_Forces>
- [DF Specs: CMP files](https://bitcores.neocities.org/df_specs/s_cmp.htm)
- [colormapAsset.h of The Force Engine](https://github.com/TheForceEngine/TheForceEngine/blob/33f39c0e39aee090064e9b5b98c210ec08c9d6f6/TheForceEngine/TFE_Asset/colormapAsset.h): 256 colours, 32 light strengths and 128 values for the headlight
