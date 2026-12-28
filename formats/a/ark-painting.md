---
id: ark-painting
name: "ARK painting"
also_known_as: []
kinds: ["raster"]
extensions: ["pnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Wildcard"]
first_released: "<=2017"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# ARK painting

A painting that a player made in the game ARK: Survival Evolved, for a canvas, a sign, a flag, a war map or the body of a figure. Every pixel is the number of one of the dyes of the game.

## How to recognise it

There is no known signature. The header has 20 bytes, most of them zero. The file name ends in the kind of object, such as `_Sign_PaintingCanvas_C.pnt`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ArkPaintingConverter](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/tree/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb) | free; changes pictures to paintings and back to PNG |

## Documentation

- [ArkPaintingConverter: README](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/README.md): what the program does
- [ArkPaintingConverter: mainwindow.cpp](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/src/mainwindow.cpp): reading and writing the file
- [ArkPaintingConverter: painting.ini](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/data/painting.ini): objects and their sizes in pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of ArkPaintingConverter.

- The header has 20 bytes. Byte 5 holds the width and byte 9 the height, both divided by a fixed unit. Byte 18 holds the product of the two. The program writes zero in all other bytes.
- One byte for every pixel follows, row by row. It is the number of a colour in the table of the game.

A canvas has 256 by 256 pixels, a war map or a body 512 by 512, and small signs 128 by 128.

## Open questions and notes

- Still to find out: the meaning of the whole header
- Still to find out: the list of colours on this page

## Sources

- Date: [Wikipedia: Ark: Survival Evolved](https://en.wikipedia.org/wiki/ARK:_Survival_Evolved). The game was finished in August 2017, and players had it from 2015 on. Also the maker
- [ArkPaintingConverter: README](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/README.md)
- [ArkPaintingConverter: mainwindow.cpp](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/src/mainwindow.cpp)
- [ArkPaintingConverter: painting.ini](https://github.com/BugRepellentExtraStrong/ArkPaintingConverter/blob/55ab9367fba4381cde5c5dde612b08a3ac7f4cfb/data/painting.ini)
