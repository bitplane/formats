---
id: nintendo-bti
name: "Nintendo BTI (GameCube / Wii)"
also_known_as: []
kinds: ["texture"]
extensions: ["bti"]
mime_types: []
platforms: ["Nintendo GameCube", "Nintendo Wii"]
developers: ["Nintendo"]
first_released: "2001"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Nintendo BTI (GameCube / Wii)

A picture for games on the Nintendo GameCube and Wii. It has the same pixels as a [TPL](../n/nintendo-wii-tpl.md) file, with another header.

## How to recognise it

There is no signature. Programs check whether the numbers in the 32-byte header make sense. The extension is `.bti`. Mario Kart Wii also uses `.btiEnv` and `.btiMat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [gclib](https://github.com/LagoLunatic/gclib) (Python) | reads, changes and makes files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BTI (File Format)](https://wiki.tockdom.com/wiki/BTI_%28File_Format%29), Custom Mario Kart wiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): the same pixel formats in a container

## Technical specification

From the Custom Mario Kart wiki. All numbers are big-endian. The header has 32 bytes:

| Byte | Meaning |
|---|---|
| 0 | format of the pixels |
| 2, 4 | width and height |
| 6, 7 | what happens past the edges |
| 8, 10, 12 | format, number and place of the palette colours |
| 20, 21 | how the picture is made larger or smaller |
| 24 | number of pictures, counting the smaller copies |
| 28 | place of the pixels |

The pixels are stored in small tiles, as in TPL files.

## Open questions and notes

- The date is the year in which the GameCube came out.

## Sources

- Date: <https://en.wikipedia.org/wiki/GameCube>
- <https://raw.githubusercontent.com/LagoLunatic/gclib/dff7278b54d4b7c94ddb4dfbe3251203f098b3cb/README.md>
- <https://wiki.tockdom.com/wiki/BTI_%28File_Format%29>
