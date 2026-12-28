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

- [Yin-Yang! X-Change Alternative](https://archive.org/details/yin-yang-x-change-alternative), Crowd, 2007, for Windows, a game for adults

GARbro has its reader for GAX among those for Crowd. Whether this game holds GAX files was not checked. archive.org was also searched for ANIM, X-Change R and Eve to Iu Na no Omocha in December 2026, without a find. The address of the maker's site was not found.

## Related formats

- [PNG](../p/png.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 00 00 00 01 (hex) |
| 4 | 16 | key |
| 20 | | the PNG file, encrypted |

The data are taken in blocks of 16 bytes, and each byte is XORed with the key byte at the same place in the block. After every block the key changes: the lowest three bits of the last-but-one decrypted byte of the block choose one of eight small steps, in which four key bytes (eight in one case) are made anew, mostly as sums of two others. The key bytes are k0 to k15, m is that last-but-one byte, and all sums are cut to one byte. The parts of a step are done one after the other, so a later one uses the new values:

| m, lowest 3 bits | Step (numbers in decimal) |
|---|---|
| 0 | k0 = k0 + m; k3 = k3 + m + 2; k4 = k2 + m + 11; k8 = k6 + 7 |
| 1 | k2 = k9 + k10; k6 = k7 + k15; k8 = k8 + k1; k15 = k3 + k5 |
| 2 | k1 = k1 + k2; k5 = k5 + k6; k7 = k7 + k8; k10 = k10 + k11 |
| 3 | k9 = k1 + k2; k11 = k5 + k6; k12 = k7 + k8; k13 = k10 + k11 |
| 4 | k0 = k1 + 111; k3 = k4 + 71; k4 = k5 + 17; k14 = k15 + 64 |
| 5 | k2 = k2 + k10; k4 = k5 + k12; k6 = k8 + k14; k8 = k0 + k11 |
| 6 | k9 = k1 + k11; k11 = k3 + k13; k13 = k5 + k15; k15 = k7 + k9; then also step 7 |
| 7 | k1 = k5 + k9; k2 = k6 + k10; k3 = k7 + k11; k4 = k8 + k12 |

The steps are the same in both sources.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageGAX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Crowd/ImageGAX.cs)
- [asmodean, gax2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/gax2png.html)
