---
id: vnmaker-encrypted-png
name: "VnMaker encrypted PNG"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# VnMaker encrypted PNG

A PNG picture hidden with a short repeating key, for the visual novel program that GARbro calls VnMaker.

## How to recognise it

There is no signature. The ending is `.png`, but the first bytes aren't those of a PNG.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes it, with one key that is built in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/VnMaker/ImagePNG.cs)

## Samples

None recorded yet.

## Original software

Not found. A [Visual Novel Maker](https://archive.org/details/visualnovelmakerwin) is on archive.org. Whether it is the program that GARbro means by "VnMaker" is not known.

## Related formats

- [PNG](../p/png.md): what is inside

## Technical specification

The whole PNG file is XORed with a key of 5 bytes that repeats from the start of the file. The key stands in GARbro's source. Whether every game uses that key isn't known.

As the first eight bytes of a PNG are always the same, the key can be read from the first five bytes of a file: XOR them with 89 50 4E 47 0D.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePNG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/VnMaker/ImagePNG.cs)
