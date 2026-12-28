---
id: darknite-yp
name: "DarkNiteSystem YP picture"
also_known_as: []
kinds: ["raster"]
extensions: []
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

# DarkNiteSystem YP picture

A packed BMP file from DarkNiteSystem, an engine for Japanese visual novels.

## How to recognise it

The file starts with `YP`. After unpacking the data start with `BM`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageYP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Marble/ImageYP.cs)

## Samples

None recorded yet.

## Original software

No copy of the engine or of a game was found. The items of the Internet Archive were searched by the name of the engine.

## Related formats

- [Marble Engine YB picture](../m/marble-yb.md): GARbro calls this format the forerunner of it
- [BMP](../b/bmp.md): the format inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `YP` |
| 0x02 | 3 | length after unpacking |
| 0x05 | 3 | length of the packed data |
| 0x08 | | packed data |

The packing is an LZ code with a window of 16,384 bytes. The window is filled with zeroes and writing starts at place 0. A byte with eight flags comes first, used from the top bit down.

- Flag 0: one plain byte.
- Flag 1: two bytes. The low four bits of the first one choose a length from the list below. Its high four bits are the low bits of the distance, and the second byte gives the eight high bits. The copy starts so many bytes before the place where the next byte is written. Distance 1 is the byte just before, so a copy may run into itself.

The lengths for 0 to 15 are 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 24, 32, 64 and 128.

The result is a complete [BMP](../b/bmp.md) file.

## Open questions and notes

- **One reader:** A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageYP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Marble/ImageYP.cs)
