---
id: gmi-image
name: "GMI image"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["Small Rockets"]
first_released: "?1995"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gmiImage"]
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# GMI image

Pictures of the Windows games Jetboat Superchamps and Jetboat Superchamps 2. The header says which bits of a pixel belong to which colour. The maker of the format wasn't found.

## How to recognise it

Extension `.img`. The first 4 bytes are ` GMI`.

## Versions and variants

| Bits | Source |
|---|---|
| 5-6-5, no transparency | Game Extractor |
| 4-4-4-4, with transparency | Game Extractor |

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) (Java) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Jetboat Superchamps IMG](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml), page of the XeNTaX wiki in its backup: the header and the two games. It names Game Extractor as the only program
- [Game Extractor's source: `Viewer_IMG_GMI.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IMG_GMI.java)

## Samples

- [dexvert samples: gmiImage](https://sembiance.com/fileFormatSamples/image/gmiImage/)

## Original software

- [Jetboat Superchamps, demo](https://archive.org/details/sr-jbs-demo-v01), Windows, 2001
- [Jetboat Superchamps 2, demo](https://archive.org/details/sr-jbs2-demo-v01), Windows, 2001
- [Jetboat Superchamps](https://archive.org/details/jetboat-superchamps-1999), Windows, 1999
- [Jetboat Superchamps 2](https://archive.org/details/jetboat-superchamps-2), Windows, 2000

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor. All numbers have 4 bytes and are little-endian.

| Offset | Meaning | 5-6-5 | 4-4-4-4 |
|---|---|---|---|
| 0 | signature: a space, then `GMI` | | |
| 4 | width | | |
| 8 | height | | |
| 12 | 1; meaning not known | | |
| 16 | bits per pixel | 16 | 16 |
| 20 | mask of the opacity | 0 | 61440 |
| 24 | mask of red | 63488 | 3840 |
| 28 | mask of green | 2016 | 240 |
| 32 | mask of blue | 31 | 15 |

The pixels start at offset 36, two bytes each, in rows from the top, without packing. The reader looks only at the opacity mask: 0 means 5-6-5, anything else 4-4-4-4.

## Open questions and notes

- The wiki page calls the mask at offset 24 blue and the one at 32 red. Game Extractor's source has red at 24, and reads the pixels that way.
- The wiki page isn't sure which of the numbers at 4 and 8 is the width.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), file `IMG_GMI.java`
