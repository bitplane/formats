---
id: gamecube-gcnt
name: "GCT texture (GCNT, GameCube)"
also_known_as: ["GCNT"]
kinds: ["texture"]
extensions: [".gct"]
mime_types: []
platforms: ["GameCube"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "developer", "versions"]
---

# GCT texture (GCNT, GameCube)

Textures in some GameCube games, such as Shrek SuperSlam and NHL 2K3. In NHL 2K3 the files lie in `.CMN` archives. The pixels are in the console's own block format.

## How to recognise it

The file starts with `GCNT`. The [TimeSplitters texture (.gct, .raw)](../t/timesplitters-gct.md) files have the same ending but another layout.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [rsgct](https://github.com/ShrekBoards/rsgct) | changes the files of Shrek SuperSlam to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GCT Image](http://web.archive.org/web/20220808111114/http://wiki.xentax.com/index.php/GCT_Image), XeNTaX wiki (archived copy): the signature and the games
- [`main.rs`](https://github.com/ShrekBoards/rsgct/blob/db6eaa1764f64e4b76a42014b82147fd8dc330b9/src/main.rs), rsgct: a reader
- [TrID's list](https://mark0.net/soft-trid-deflist-g.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): Nintendo's own texture format with the same kinds of pixels

## Technical specification

From rsgct. Numbers are big-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `GCNT` |
| 16 | 2 | width |
| 18 | 2 | height |
| 64 | | pixels |

The rest of the header is not read.

The pixels are in the block format CMPR. The picture is cut into tiles of 8×8 pixels, row by row from the top. A tile has four blocks of 4×4 pixels in the order upper left, upper right, lower left, lower right. A block has 8 bytes: two colours of 16 bits (from the highest bit 5 red, 6 green, 5 blue), then 2 bits per pixel, highest bits first. 0 and 1 are the two colours. If the first colour, taken as a number, is larger than the second, 2 and 3 are the colours at one third and two thirds of the way from the first to the second. If not, 2 is the middle and 3 is clear.

## Open questions and notes

Whether the header has a number for other pixel formats is not known. rsgct always reads CMPR.

## Sources

- Date: no source
- [GCT Image](http://web.archive.org/web/20220808111114/http://wiki.xentax.com/index.php/GCT_Image)
- [`main.rs`](https://github.com/ShrekBoards/rsgct/blob/db6eaa1764f64e4b76a42014b82147fd8dc330b9/src/main.rs)
- [TrID's list](https://mark0.net/soft-trid-deflist-g.html)
