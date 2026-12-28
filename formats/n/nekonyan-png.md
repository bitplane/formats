---
id: nekonyan-png
name: "NekoNyan sliced PNG"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: []
platforms: ["Windows"]
developers: ["NekoNyan"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# NekoNyan sliced PNG

Files that end in `.png` but hold up to eight WebP pictures, each a strip of the whole. They come from releases by NekoNyan that run on the Artemis engine. The start of each strip is lightly scrambled.

## How to recognise it

The first byte is 40, and the PNG signature is missing.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNekoPNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artemis/ImageNekoPNG.cs). A search of public code found no other reader.

## Samples

None recorded yet.

## Original software

Not found. A search of the titles on archive.org gave nothing. The maker's site refuses automated readers.

## Related formats

- [WebP](../w/webp.md): what is inside
- [Artemis IPT](../a/artemis-ipt.md): another picture file of the same engine

## Technical specification

Little-endian, 4 bytes each: from offset 0 eight places in the file, then from offset 32 eight lengths. The first place is always 0x40, right behind this list. All eight are used: the reader takes a file only if each piece has at least 32 bytes.

Each piece is a complete WebP file. To its first 16 bytes the number 0x77 times the place of the byte (0 to 15) was added; take it away again, keeping 8 bits, to read the piece.

The pieces lie one below the other in the order of the list.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageNekoPNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artemis/ImageNekoPNG.cs)
