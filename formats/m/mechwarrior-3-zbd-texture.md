---
id: mechwarrior-3-zbd-texture
name: "MechWarrior 3 and Recoil ZBD textures"
also_known_as: ["ZBD", "rtexture.zbd", "rimage.zbd", "rmechtex.zbd"]
kinds: ["texture"]
extensions: ["zbd"]
mime_types: []
platforms: ["Windows"]
developers: ["Zipper Interactive"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# MechWarrior 3 and Recoil ZBD textures

Textures and other pictures of the games MechWarrior 3, Recoil and Crimson Skies. The ending `.zbd` stands for several kinds of files of these games. The one here holds pictures with 16-bit colours or palettes.

## How to recognise it

The file starts with the numbers 0 and 1, 4 bytes each. In other `.zbd` files of the same games the second number is different.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files of Recoil and MechWarrior 3 and shows the textures |
| [mech3ax](https://github.com/AaronScottAndrews/mech3ax) | turns the textures of MechWarrior 3, its add-on, Recoil and Crimson Skies into PNG files and back, byte for byte |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ZBD_ZBDTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZBD_ZBDTEX.java) and [`Plugin_ZBD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ZBD.java)
- mech3ax: [`textures.rs`](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-image/src/textures.rs)

## Samples

None recorded yet.

## Original software

- [MechWarrior 3, demo](https://archive.org/details/Mechwarrior3Demo) (Zipper Interactive, 1999, Windows)
- [MechWarrior 3](https://archive.org/details/mech-warrior-3.iso) (1999, Windows)
- [MechWarrior 3: Pirate's Moon](https://archive.org/details/MechWarrior3PiratesMoonExpansionPackUSA) (December 1999, Windows)
- [Recoil, demo](https://archive.org/details/RecoilDemo) (1999, Windows)
- [Recoil 1.0.6.8](https://archive.org/details/recoil-us-1999-win-1.0.6.8) (1999, Windows)
- [Crimson Skies](https://archive.org/details/crimsonskies-pc-redump) (Windows): several editions

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 4 | 1 |
| 8 | 4 | number of palettes that textures share |
| 12 | 4 | number of textures |
| 16 | 8 | 0 |
| 24 | 40 each | list of the textures: name (32 bytes), place (4), number of the shared palette (4) or −1 |
| | 512 each | the shared palettes: 256 colours of 16 bits |

Then come the textures in the order of the list, without gaps:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | 0 |
| 12 | 2 | number of colours in the palette, 0 for 16-bit pixels |
| 14 | 2 | stretching: 0 none, 1 up and down, 2 sideways, 3 both; Crimson Skies also has 4, 7 and 8 |
| 16 | | the pixels: 2 bytes each, or 1 byte with a palette |
| | width × height | opacity, one byte each, only with flag 8 |
| | 2 each | the texture's own palette, if it has one |

| Flag | Meaning |
|---|---|
| 1 | always set |
| 2 | has opacity |
| 4 | has no opacity |
| 8 | the opacity is in a table of its own |
| 16 | uses a shared palette |
| 32, 64, 128 | used by the game while it runs; no meaning in a file |

A colour has blue in bits 0 to 4, green in 5 to 10 and red in 11 to 15. With flag 2 but not 8, a 16-bit pixel of 0 is clear and all others are not.

## Open questions and notes

- With a palette and simple opacity it isn't known which colour is clear, says mech3ax.
- Game Extractor doesn't read a texture's own palette.
- mech3ax says that two textures can have the same name.

## Sources

- Date: <https://en.wikipedia.org/wiki/Recoil_%28video_game%29>
- [`Viewer_ZBD_ZBDTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZBD_ZBDTEX.java)
- [`Plugin_ZBD`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_ZBD.java)
- [`textures.rs`](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-image/src/textures.rs)
