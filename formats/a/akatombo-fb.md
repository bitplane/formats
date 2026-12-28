---
id: akatombo-fb
name: "Akatombo FB picture"
also_known_as: ["FB"]
kinds: ["raster"]
extensions: ["fb"]
mime_types: []
platforms: ["Windows"]
developers: ["Akatombo"]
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

# Akatombo FB picture

A picture in full colour of the visual novel maker Akatombo. Each pixel is stored as a difference from a pixel next to it, with short codes for small differences.

## How to recognise it

The file starts with `FB`, then the bytes 18 00 (hex).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Akatombo/ImageFB.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Akatombo", also in Japanese, and Succubus ~Ochita Tenshi~. The address of the maker's site was not found.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FB` |
| 2 | 1 | bits per pixel: 24 |
| 3 | 1 | 0 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | packed pixels |

The packed data are bits, the highest bit of each byte first. The bottom row comes first. Each pixel starts with a code for the colour to begin with:

| Bits | Begin with |
|---|---|
| 1 | 0, 0, 0 |
| 010 | the pixel above in the unpacked data (the row before) |
| 011 | the pixel to the right of that one |
| 000 | the pixel to the left |
| 001 | the pixel to the left in the row before |

The rows follow each other without a break: to the left of the first pixel of a row stands the last pixel of the row before. A pixel before the start of the data counts as 0, 0, 0. Then three differences follow, for blue, green and red. They are always there and are added to the first colour, modulo 256.

**A difference** is written like this: n bits 1, one bit 0, then n + 1 more bits. Put a 1 in front of these last bits and read them as a number m. With v = m ÷ 2 (rounded down) − 1, the difference is v if m is even, and −v − 1 if m is odd.

| Bits | Difference |
|---|---|
| 0 0 | 0 |
| 0 1 | −1 |
| 10 00 | 1 |
| 10 01 | −2 |
| 10 10 | 2 |
| 10 11 | −3 |
| 110 000 | 3 |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Akatombo/ImageFB.cs)
