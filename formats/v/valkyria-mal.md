---
id: valkyria-mal
name: "Valkyria MAL mask"
also_known_as: ["MSK00"]
kinds: ["raster"]
extensions: ["mal"]
mime_types: []
platforms: ["Windows"]
developers: ["Valkyria"]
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

# Valkyria MAL mask

An 8-bit grey mask packed with runs, for the visual novel engine that GARbro calls Valkyria.

## How to recognise it

The file starts with `MICO`, followed by `MSK00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMAL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ImageMAL.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name Valkyria. A web search found no site of the maker; valkyria.jp belongs to a game series of Sega.

## Related formats

- [Valkyria MG2 picture](../v/valkyria-mg2.md): the colour picture with the same first four bytes
- [Valkyria ODN picture](../v/valkyria-odn-picture.md): an older picture without a header

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MICO` |
| 0x04 | 5 | `MSK00` |
| 0x09 | 1 | not known |
| 0x0A | 2 | width |
| 0x0C | 2 | height |
| 0x0E | | packed pixels |

Numbers have the low byte first. The data are items that start with a 2-byte number. When its highest bit is set, the other 15 bits are a count and that many plain bytes follow. Otherwise the number is a count, and the one byte after it is written that often. The top row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageMAL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ImageMAL.cs)
