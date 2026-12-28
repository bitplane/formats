---
id: cachebox-pack
name: "CacheBox map pack (PACK)"
also_known_as: ["CacheBox"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["pack"]
mime_types: []
platforms: ["Android", "Windows"]
developers: ["Team CacheBox"]
first_released: "<=2010"
date_basis: "sourced limit: Mobile Atlas Creator could write the format from version 1.7 of 5 February 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# CacheBox map pack (PACK)

A map for use without a connection in the geocaching program CacheBox. One file holds the small pictures (tiles) of one layer.

## How to recognise it

There is no signature. The file begins with three texts of fixed length, filled up with spaces.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Mobile Atlas Creator](https://github.com/larroy/mobac) (Java, open source) | writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Mobile Atlas Creator, [`CacheBox.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/CacheBox.java)

A search in repository names found no program that reads the files.

## Samples

None recorded yet.

## Original software

- [CacheBox, source code](https://github.com/Ging-Buh/cachebox/blob/5416d6729ab50d65db3e3a224518087352c30009/README.md), for Android and Windows. Its code for these maps was not looked for

## Related formats

- [AlpineQuest map (AQM)](../a/alpinequest-map.md), [GEMF map archive](../g/gemf.md): other files with tiles of a map

## Technical specification

This is what Mobile Atlas Creator writes. All numbers are stored low byte first.

**Header, 428 bytes:**

| Bytes | Meaning |
|---|---|
| 32 | name of the layer |
| 128 | name to show |
| 256 | address of the source; Mobile Atlas Creator leaves it empty |
| 8 | a time, here 0 |
| 4 | number of rectangles |

**Each rectangle, 28 bytes:** zoom level, lowest x, highest x, lowest y and highest y (4 bytes each), then the place of its table (8 bytes).

**Tables:** the place of each tile (8 bytes), row by row. After the last table comes one more number, the end of the last tile. The length of a tile is the difference between its place and the next one. A missing tile has the same place as the next one.

**Tiles** are whole PNG or JPEG files.

## Open questions and notes

- The places of the tables that Mobile Atlas Creator writes are 8 bytes too high. A remark in its source says that this is because of a bug in CacheBox.

## Sources

- [Mobile Atlas Creator: `CHANGELOG.txt`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/CHANGELOG.txt)
- [`CacheBox.java`](https://github.com/larroy/mobac/blob/a94c3bc6926e2202122de9c93c5661a2a905c2f7/src/main/java/mobac/program/atlascreators/CacheBox.java)
- [CacheBox, `README.md`](https://github.com/Ging-Buh/cachebox/blob/5416d6729ab50d65db3e3a224518087352c30009/README.md): the maker and the platforms
