---
id: lions-song-tex
name: "The Lion's Song texture"
also_known_as: ["XET", "PSR bundle"]
kinds: ["texture"]
extensions: ["tex", "bundle"]
mime_types: []
platforms: ["Windows"]
developers: ["Mi'pu'mi Games"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# The Lion's Song texture

Textures of the adventure game The Lion's Song, without packing.

## How to recognise it

The file starts with a space and `XET`, which is "TEX " read backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.bundle` archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BUNDLE_PSR_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BUNDLE_PSR_TEX_XET.java) and [`Plugin_BUNDLE_PSR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BUNDLE_PSR.java)

## Samples

None recorded yet.

## Original software

- [The Lion's Song 1.0.9](https://archive.org/details/The_Lion_s_Song_1.0.9_ios_9.0) (Mipumi, iOS)

This is the edition for iPhone and iPad; whether it has the same files isn't known. The Windows edition was not found: archive.org was searched, and the web archive's lists of mipumi.com and lionssong.com have no program. It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | space, `XET` |
| 4 | 29, perhaps the kind of pixels |
| 8 | width |
| 12 | height |
| 16 | 1, perhaps the number of sizes |
| 20 | length of the pixels |
| 24 | the pixels: red, green, blue, opacity |

The archive is packed as a whole. It starts with its length before and after packing. Inside, blocks for the kinds of files follow each other, each with `SPSR`, the kind in four letters backwards, and the number of files. Each file has an unknown number and its length in front.

## Open questions and notes

- The game Nitro Stunt Racing has textures that start with `XET` and a zero. They have nothing else in common.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Lion%27s_Song>
- [`Viewer_BUNDLE_PSR_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BUNDLE_PSR_TEX_XET.java)
- [`Plugin_BUNDLE_PSR`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BUNDLE_PSR.java)
