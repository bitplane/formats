---
id: afs-we00
name: "AFS WE00"
also_known_as: ["Pro Evolution Soccer textures"]
kinds: ["texture"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Konami"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["afsWE00"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# AFS WE00

Pictures from the Windows versions of Konami's Pro Evolution Soccer 2008 and 2009, taken out of the games' AFS archives. The page is named after the reader that found them; the files have no extension.

## How to recognise it

`WE00` stands before the picture's own header, at a distance given by the header. No other description of the signature was found.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (open source, Java) | reads three kinds: RGB, RGBA and indexed; also passes on pictures that are really DDS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor: `Viewer_AFS_AFS_WE00.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_AFS_AFS_WE00.java), the only description found

## Samples

- [dexvert samples: afsWE00](https://sembiance.com/fileFormatSamples/image/afsWE00/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor's source. Numbers are little-endian. A 12-byte start gives the length of a header that ends at the text `WE00`. A type number comes 14 bytes into it: 12 means RGB and 16 means RGBA, uncompressed. After `WE00` come the width and height, 2 bytes each, 4 bytes that are skipped, and the pixels. Some files hold a complete DDS picture in place of this.

## Open questions and notes

- The survey guessed the year 2000. The games that use it, by Game Extractor, are from the 2008 and 2009 seasons.

## Sources

- Date: no source
- [Wikipedia: Winning Eleven](https://en.wikipedia.org/wiki/Winning_Eleven)
- [Game Extractor: `Viewer_AFS_AFS_WE00.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_AFS_AFS_WE00.java)
