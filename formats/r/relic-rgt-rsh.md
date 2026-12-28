---
id: relic-rgt-rsh
name: "Relic RGT / RSH"
also_known_as: ["Relic Chunky texture"]
kinds: ["texture"]
extensions: ["rgt", "rsh", "rtx"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
first_released: "2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["relicRGTImage"]
opened_by: "open tool"
status: researched
needs: []
---

# Relic RGT / RSH

Pictures for walls and objects in games by Relic, such as Warhammer 40,000: Dawn of War (2004). A `.rgt` file has one picture. A `.rsh` file has the normal textures of a model.

## How to recognise it

Begins with the text `Relic Chunky`. Relic uses this container for other files too.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.rgt` | one picture |
| `.rsh` | textures of a model, in layers: colour, shine and glow |
| `.rtx` | textures with the army's colour already in them, for the single-player story and for games with team colours turned off |
| [`.wtp`](../r/relic-wtp.md) | which parts take the player's colour |

The last three come from [a list of the game's files](https://github.com/amorgun/dow_utils/blob/3ce2d2333f7409b7f75388ee86802dd5d4306c48/articles/files.md).

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes `.rgt`: DXT and plain pixels, but not masks, grey or bump maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Files of Dawn of War](https://github.com/amorgun/dow_utils/blob/3ce2d2333f7409b7f75388ee86802dd5d4306c48/articles/files.md), dow_utils: what each kind of file is for

## Samples

- [dexvert samples: relicRGTImage](https://sembiance.com/fileFormatSamples/image/relicRGTImage/)

## Original software

- [Dawn of War: Winter Assault, demo](https://archive.org/details/DawnOfWarWinterAssault_201404) (Windows, 2005)

## Related formats

- [Relic WTP team colour texture](../r/relic-wtp.md): the same container, for the parts that take a colour
- [DDS](../d/directdraw-surface.md): also keeps DXT pictures with smaller copies

## Technical specification

From Game Extractor's source. Numbers are little-endian. After 36 bytes of header come blocks. Each begins with `DATA` or `FOLD` (a block with others inside), four letters, a version, the length of the data, the length of a name (4 bytes each), 8 bytes that the reader skips, and the name:

| Block | What is there |
|---|---|
| `TFMT` | width and height (4 bytes each), 8 skipped bytes, kind of pixel (4) |
| `TMAN` | the number of copies, then for each copy its full and its packed length, 4 bytes each |
| `TDAT` | the pixels, from the smallest copy to the largest |

If the two lengths are different, the copy is packed with zlib. The unpacked data then begins with 16 more bytes, which the reader skips. In a copy that isn't packed it skips nothing.

The kinds of pixel that the reader can open are 0 (red, green), 1 and 20 (red, green, blue), 2 and 21 (with alpha), 13 and 22 (DXT1), 14 and 23 (DXT3), 15 and 24 (DXT5). The bottom row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warhammer_40,000:_Dawn_of_War>
- [Game Extractor: `Viewer_RGT_RELIC.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RGT_RELIC.java)
- [Files of Dawn of War](https://github.com/amorgun/dow_utils/blob/3ce2d2333f7409b7f75388ee86802dd5d4306c48/articles/files.md)
