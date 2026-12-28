---
id: soft-house-sprite-bitmap
name: "Soft House sprite bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Soft House Sprite"]
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["softHouseSprite"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Soft House sprite bitmap

A picture format from games by Soft House Sprite. It is a [BMP](../b/bmp.md) file with a changed start.

## How to recognise it

Files start with `PIC` and a zero byte (`50 49 43 00`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| GARbro | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePIC.cs)

## Samples

- [dexvert samples: softHouseSprite](https://sembiance.com/fileFormatSamples/image/softHouseSprite/)

## Original software

Not found. The source of the reader names no game. Archive.org has nothing under the maker's name, only X68000 games by a maker called Sprite, which may be someone else. No site of the maker is known.

## Related formats

- [BMP](../b/bmp.md)

## Technical specification

The first 10 bytes of a BMP file are replaced by `PIC` and zeros. The rest is an ordinary BMP file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro: `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImagePIC.cs)
