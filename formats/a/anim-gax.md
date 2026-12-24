---
id: anim-gax
name: "ANIM GAX picture"
also_known_as: ["GAX"]
kinds: ["raster"]
extensions: ["gax"]
mime_types: []
platforms: ["Windows"]
developers: ["ANIM"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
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

# ANIM GAX picture

An encrypted PNG picture from visual novels by the Japanese maker ANIM. The key stands in the file.

## How to recognise it

Starts with 00 00 00 01 (hex), then 16 bytes of key. There is no text to go by.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGAX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageGAX.cs)
- [asmodean, gax2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gax2png.html) (archived): a tool with source, from August 2011

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 00 00 00 01 (hex) |
| 4 | 16 | key |
| 20 | | the PNG file, encrypted |

The data are taken in blocks of 16 bytes, and each byte is XORed with the key byte at the same place in the block. After every block the key changes: the lowest three bits of the last-but-one decrypted byte of the block choose one of eight small steps, in which four key bytes (eight in one case) are made anew, mostly as sums of two others. The steps stand in both sources and are the same in both.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageGAX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageGAX.cs)
- [asmodean, gax2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gax2png.html)
