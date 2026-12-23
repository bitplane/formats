---
id: red-storm-rsb
name: "Red Storm RSB"
also_known_as: []
kinds: ["texture"]
extensions: ["rsb"]
mime_types: []
platforms: ["Windows"]
developers: ["Red Storm Entertainment"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["redStormRSB"]
opened_by: "open tool"
status: researched
needs: ["versions", "documentation"]
---

# Red Storm RSB

Pictures for walls and objects in games by Red Storm Entertainment, such as Rainbow Six (1998) and Ghost Recon.

## How to recognise it

There is no signature. The first number is 2, 4, 5 or 6 in the files that Game Extractor's author saw. The extension is `.rsb`.

Names other tools give it: `Red Storm File Format :rsb:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes three kinds of pixel |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: redStormRSB](https://sembiance.com/fileFormatSamples/image/redStormRSB/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor's source. All header numbers have 4 bytes and are little-endian: an unknown one, the width, the height, and the number of bits for red, green, blue and transparency. The pixels follow, not packed. The reader knows 8+8+8+8, 4+4+4+4 and 5+6+5 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tom_Clancy's_Rainbow_Six_(video_game)>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 388
- [Game Extractor: `Viewer_RSB.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_RSB.java)
