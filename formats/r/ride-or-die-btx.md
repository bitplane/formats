---
id: ride-or-die-btx
name: "187 Ride or Die BTX texture"
also_known_as: ["BTX"]
kinds: ["raster", "texture"]
extensions: ["btx"]
mime_types: []
platforms: ["Xbox"]
developers: ["Ubisoft Paris"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# 187 Ride or Die BTX texture

Textures of the Xbox game 187 Ride or Die, stored as DXT blocks behind a header of 40 bytes.

## How to recognise it

The file starts with `.BTX`. The number after it is 8 or 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_MFD_BTX_BTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MFD_BTX_BTX.java): the header and the two kinds of blocks

## Samples

None recorded yet.

## Original software

- [187 Ride or Die, press kit](https://archive.org/details/redump-id-71378), 2005, Europe, image of the disc
- [187 Ride or Die, demo](https://archive.org/details/187-ride-or-die-sled-53537), PlayStation 2, 30 May 2005, Europe; its files may be of another kind
- [187 Ride or Die](https://archive.org/details/20240524_20240524_2340), PlayStation 2, North America, image of the DVD; its files may be of another kind

Perhaps a changed copy: [187 Ride or Die](https://archive.org/details/187rideordie), Xbox, in Spanish: the files of the disc in one archive, dated 2020; no unchanged copy for the Xbox was found

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `.BTX` |
| 0x04 | format: 8 = DXT1, 10 = DXT5 |
| 0x08 | width |
| 0x0C | height |
| 0x10 | 24 bytes: flags, the number 32, a 2, and a 0 or 2; the meaning isn't known |
| 0x28 | blocks of the picture, top row first |

## Open questions and notes

- The reader takes one picture from the file. It doesn't say whether smaller levels follow.
- A search of public code found no other reader.

## Sources

- Date, maker: [Wikipedia: 187 Ride or Die](https://en.wikipedia.org/wiki/187_Ride_or_Die)
- [Game Extractor, `Viewer_MFD_BTX_BTX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MFD_BTX_BTX.java)
