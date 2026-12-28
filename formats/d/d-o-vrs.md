---
id: d-o-vrs
name: "D.O. VRS picture"
also_known_as: ["VRS"]
kinds: ["raster"]
extensions: ["vrs"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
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
needs: ["date", "samples", "documentation"]
---

# D.O. VRS picture

A packed picture with 256 colours from games of the Japanese maker D.O.

## How to recognise it

The file starts with `DO` and two zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageVRS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageVRS.cs). A search of public code found no other reader

## Samples

None recorded yet.

## Original software

- [Zatsuon Ryouiki](https://archive.org/details/zathuonryoiki-win), D.O., January 1996, the CD for Windows 95. Whether it holds pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [D.O. GGS and GGA pictures](../d/d-o-ggs.md) and [D.O. TAN animation](../d/d-o-tan.md): other formats of the maker
- [Ikura GDL GGD picture](../i/ikura-gdl-ggd.md): pictures of its later engine

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `DO`, 0, 0 |
| 0x04 | 2 | width |
| 0x06 | 2 | height |
| 0x08 | 4 | meaning not known |
| 0x0C | 768 | palette: 256 colours in the unusual order blue, red, green |
| 0x30C | | packed pixels, top row first |

| Code | Then follow | Meaning |
|---|---|---|
| 00 to 3F | plain bytes | as many plain bytes as the low six bits say; if they are 0, a byte with the count less 64 comes first |
| 40 to 7F | | repeat the last byte: the low six bits plus 1, or, if they are 0, the next byte plus 65 |
| 80 to FF | a byte | copy: the low four bits are the high part of the distance, the byte the low part, plus 1. Bits 4 to 6 plus 2 are the length; if they are 0, one more byte plus 10 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageVRS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageVRS.cs)
