---
id: talos-principle-tex
name: "The Talos Principle texture"
also_known_as: ["CTSEMETA", "Serious Engine 4 texture"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Croteam"]
first_released: "<=2014"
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

# The Talos Principle texture

Textures of the game The Talos Principle, made with a newer version of the Serious Engine by Croteam. The file describes all its contents by names of types, as many files of this engine do, and the pixels come at the end.

## How to recognise it

The file starts with `CTSEMETA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ZIP_PK_TEX_CTSE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_TEX_CTSE.java)

## Samples

None recorded yet.

## Original software

- [The Talos Principle on Steam](https://store.steampowered.com/app/257510/), Croteam, 11 December 2014, on sale
- [The Talos Principle](https://archive.org/details/the-talos-principle): a disc image dated 26 November 2020. The page doesn't say for which system it is. Perhaps a changed copy: its maker isn't stated

## Related formats

- [Serious Engine texture file](../s/serious-engine-texture-file.md): the textures of the first Serious Engine

## Technical specification

Numbers have 4 bytes, the low byte first. `CTSEMETA`, an unknown number, 11, and a text with its length in front. Then come parts, each with four letters and the number of its entries:

| Part | Each entry |
|---|---|
| `MSGS` | empty |
| `INFO` | 16 bytes |
| `RFIL` | 0, an unknown number, and a name with its length: other files that are needed |
| `IDNT` | 8 bytes |
| `EXTY` | a number and a name with its length: types described elsewhere |
| `INTY` | `DTTY`, a number, a name with its length, and the description of a type |
| `EXOB` | empty |
| `OBTY` | two numbers |
| `EDTY` | empty |
| `OBJS` | an object: 12 unknown bytes, a name with its length, 8 bytes |
| `DCON` | a texture, 48 bytes |
| `STAR` | the pixels |

**`DCON`:** 32 unknown bytes, the width, the height, 1, and the kind of pixels.

| Kind | Pixels |
|---|---|
| 3 | blue, green, red, opacity |
| 7 | opacity, blue, green, red |
| 8 | red, green, blue, opacity |
| 9 | DXT1 |
| 10 | DXT5 |
| 15 | BC5 |

After `STAR` come the pixels of all entries, one after the other, without anything between.

## Open questions and notes

- The reader doesn't know all forms of `INTY` and stops at others.
- It expects no smaller sizes. If there are several entries of `DCON`, they may be the sizes of one texture.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Talos_Principle>
- [`Viewer_ZIP_PK_TEX_CTSE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZIP_PK_TEX_CTSE.java)
