---
id: relic-rgt-rsh
name: "Relic RGT / RSH"
also_known_as: ["Relic Chunky texture"]
kinds: ["texture"]
extensions: ["rgt", "rsh"]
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
needs: ["versions", "documentation"]
---

# Relic RGT / RSH

Pictures for walls and objects in games by Relic, such as Warhammer 40,000: Dawn of War (2004). A `.rgt` file has one picture. What a `.rsh` file has was not found.

## How to recognise it

Begins with the text `Relic Chunky`. Relic uses this container for other files too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes `.rgt`: DXT and plain pixels, but not masks, grey or bump maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: relicRGTImage](https://sembiance.com/fileFormatSamples/image/relicRGTImage/)

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): also keeps DXT pictures with smaller copies

## Technical specification

From Game Extractor's source. Numbers are little-endian. After 36 bytes of header come blocks. Each begins with `DATA` or `FOLD` (a block with others inside), four letters, a version, a length and a name:

| Block | What is there |
|---|---|
| `TFMT` | width, height and kind of pixel |
| `TMAN` | for each copy: its full and its packed length |
| `TDAT` | the pixels, from the smallest copy to the largest |

If the two lengths are different, the copy is packed with zlib.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Warhammer_40,000:_Dawn_of_War>
- [Game Extractor: `Viewer_RGT_RELIC.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_RGT_RELIC.java)
