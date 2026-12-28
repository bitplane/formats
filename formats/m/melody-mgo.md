---
id: melody-mgo
name: "Melody MGO picture"
also_known_as: ["MGO"]
kinds: ["raster"]
extensions: ["mgo"]
mime_types: []
platforms: ["Windows"]
developers: ["Melody"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Melody MGO picture

A packed Windows bitmap with a name and a list in front, from the visual novel maker Melody.

## How to recognise it

The file starts with `MGOB` and the number 5 in 4 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMGO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Melody/ImageMGO.cs): header and packing

## Samples

None recorded yet.

## Original software

- [Rendezvous](https://archive.org/details/rendezvous_200003) (Melody, March 2000, Windows): a game for adults, as a disc image

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

All numbers have 4 bytes, the low byte first.

- 0x00: `MGOB`
- 0x04: 5
- 0x08: length of the unpacked data
- 0x0C: packed data

**Packing.** LZSS as a stream of bits, read from the lowest bit of each byte. A bit 1: a plain byte follows in 8 bits. A bit 0: a copy; 12 bits give a place in the window, then 4 bits the length less 2. The place counts from the start of the window, not back from the last byte. The window has 4,096 bytes, all 0 at first, and writing starts at place 1.

**Unpacked data:**

1. A name that ends with a zero byte, filled up to a multiple of 4 bytes.
2. A number, then that many records of 16 bytes. Their meaning isn't known.
3. A whole [BMP](../b/bmp.md) file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageMGO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Melody/ImageMGO.cs)
