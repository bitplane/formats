---
id: eye-csf
name: "Eye CSF bitmap"
also_known_as: ["CSF"]
kinds: ["raster"]
extensions: ["csf"]
mime_types: []
platforms: ["Windows"]
developers: ["Eye"]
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

# Eye CSF bitmap

A Windows bitmap packed with LZSS, used in visual novels of the Japanese maker Eye.

## How to recognise it

The file starts with `CSF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCSF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Eye/ImageCSF.cs): the place of the packed data

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for visual novels of the maker, without a result; its name is too common a word to search for well. The reader used here names no game, and no site of the maker is known.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

- Offset 0, 3 bytes: `CSF`.
- Offset 3, 8 bytes: not known.
- Offset 11: a whole [BMP](../b/bmp.md) file, packed with LZSS.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageCSF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Eye/ImageCSF.cs)
