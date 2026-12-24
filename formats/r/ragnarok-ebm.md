---
id: ragnarok-ebm
name: "Ragnarok Online guild emblem (EBM)"
also_known_as: ["guild emblem"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["ebm"]
mime_types: []
platforms: ["Windows"]
developers: ["Gravity"]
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
needs: ["date", "samples", "original software"]
---

# Ragnarok Online guild emblem (EBM)

The emblem of a player's guild in the online game Ragnarok Online. It is an ordinary BMP picture that has been packed with zlib. The game keeps the emblems it gets from the server in this form.

## How to recognise it

There is no signature of its own. The whole file is a zlib stream; after unpacking it starts with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Any program that unpacks zlib | the result is a [BMP](../b/bmp.md) file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ragnarok Research Lab: EBM](https://ragnarokresearchlab.github.io/file-formats/ebm/): what the file is
- [`Gr2Monster.cpp`](https://github.com/Sziadan/open-midgard/blob/9fc8f193299a1def861fad38b1e3c276bc5190ee/src/world/Gr2Monster.cpp) of Open Midgard, an open client: unpacks an emblem with zlib and reads the BMP. Its repository has files for an AI helper (`.cursor`), and a few of its commits are marked as written with one

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the picture inside
- [Ragnarok Online SPR sprite](../r/ragnarok-spr.md) and [Ragnarok Online ACT animation](../r/ragnarok-act.md): figures and movements of the game

## Technical specification

The file is one zlib stream without a header or a length. It unpacks to a complete BMP file.

Open Midgard allows at most 8,192 bytes, packed as well as unpacked.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Ragnarok Research Lab: EBM](https://ragnarokresearchlab.github.io/file-formats/ebm/)
- [`Gr2Monster.cpp`](https://github.com/Sziadan/open-midgard/blob/9fc8f193299a1def861fad38b1e3c276bc5190ee/src/world/Gr2Monster.cpp)
