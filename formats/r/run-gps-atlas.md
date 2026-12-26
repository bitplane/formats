---
id: run-gps-atlas
name: "Run.GPS atlas (RATLAS)"
also_known_as: ["Run.GPS Atlas File"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["ratlas"]
mime_types: []
platforms: ["mobile phones"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.8 RC 1 of 23 October 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "developer", "a second description"]
---

# Run.GPS atlas (RATLAS)

A map for use without a connection in the sports program Run.GPS. It keeps PNG tiles in a file with a tree of numbered entries.

## How to recognise it

The first 8 bytes are the number 8723487877262773 and the next 4 are 3, both high byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobile Atlas Creator, [`RunGPSAtlas.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/RunGPSAtlas.java) and [`RunGPSAtlasFile.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/impl/rungps/RunGPSAtlasFile.java)

A search of the web found no other description and no other program that reads the files.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MGMaps stored maps (MGM)](../m/mgmaps-stored-maps.md), [AlpineQuest map (AQM)](../a/alpinequest-map.md): other tile maps for phones

## Technical specification

All numbers are stored high byte first.

**Header, 128 bytes:** the mark (8 bytes), the version, 3 (4 bytes), and the size of the index (4 bytes). The rest is not used.

**Index:** a tree of entries of 20 bytes, from byte 128 on:

| Bytes | Meaning |
|---|---|
| 4 | key |
| 8 | value |
| 4 | place of the next entry at the same level |
| 4 | place of the first entry below this one |

These two places count from the start of the file; −1 means none. The first entry is the root and has the key −1.

**Data** starts directly behind the index. A tile is found by going down the tree with its zoom level, x and y. Below that, key 1 gives the place of the data, counted from the end of the index, and key 2 its length.

**Facts about the map** are kept in the same tree, under zoom level 0:

| Keys | Meaning |
|---|---|
| 0, 0, 0 | version, 3 |
| 0, 0, 1 | the text `Run.GPS Atlas File` |
| 0, 0, 2 | name of the atlas |
| 0, 0, 3 | source of the map |
| 0, 0, 4 | program that wrote the file |
| 0, 1, 1 | lowest zoom level |
| 0, 1, 2 | highest zoom level |

The three numbers are the value of the entry itself. Texts (UTF-8) are stored like tiles, with their place and length under keys 1 and 2.

## Open questions and notes

None recorded yet.

## Sources

- [`RunGPSAtlas.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/RunGPSAtlas.java)
- [`RunGPSAtlasFile.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/impl/rungps/RunGPSAtlasFile.java)
