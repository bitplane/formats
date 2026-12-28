---
id: dorling-kindersley-sbmp
name: "Dorling Kindersley SBMP"
also_known_as: []
kinds: ["raster"]
extensions: ["sbm"]
mime_types: []
platforms: []
developers: ["Dorling Kindersley"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dorlingKindersleySBMP"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Dorling Kindersley SBMP

A picture format named after the publisher Dorling Kindersley. It cuts a 256-colour bitmap into tiles.

## How to recognise it

Extension `.sbm`. Files start with `RIFF`, a 4-byte size, and `SBMPsbmh`.

Names other tools give it: `Dorling Kindersley SBMP`, `Generic RIFF file SBMP`.

## Versions and variants

Tiles are either plain or packed with Windows RLE8. A mode number in the header sets whether tile rows run from the top or the bottom.

## What opens it

| Program | What it does |
|---|---|
| na_eofdec | decodes the picture: its source joins the tiles, plain or packed, into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: dorlingKindersleySBMP](https://sembiance.com/fileFormatSamples/image/dorlingKindersleySBMP/)
- The CD of the [World Reference Atlas](https://archive.org/details/dorling-kindersley-world-reference-atlas) has many `.SBM` files of May 1995, by its list, for example `AF2CO/AFGH/AFGH2M.SBM`. It was not opened for this page.

## Original software

- [Dorling Kindersley World Reference Atlas](https://archive.org/details/dorling-kindersley-world-reference-atlas) (CD, 1995). It was not opened for this page.

## Related formats

- Windows BMP: the header inside is a Windows bitmap header

## Technical specification

Little-endian RIFF file. From na_eofdec:

- `sbmh`, 30 bytes: number of tiles, mode, a size, tile width and height, 10 more bytes
- `bmi `: a Windows bitmap header with its palette
- `indx`: 12 bytes for each tile: number, position in the file (`FFFFFFFF` for none), and x and y in the picture
- each tile: 4 unknown bytes, a size, and the pixels. If the size equals tile width times height they are plain, otherwise RLE8

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [na_eofdec](https://nihav.org/), 0.1.5: `src/input/archives/sbmp.rs`
