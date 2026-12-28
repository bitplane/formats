---
id: nxlib-dcg
name: "NxLib DCG picture"
also_known_as: ["DCG"]
kinds: ["raster"]
extensions: ["dcg"]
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

# NxLib DCG picture

A Windows bitmap with three letters in front. GARbro names it after "NxLib", without saying more about it.

## How to recognise it

The file starts with `DCGBM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/NxLib/ImageDCG.cs): where the bitmap starts

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker for this format, so there was no name to search for.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

- Offset 0: `DCG`
- Offset 3: a whole [BMP](../b/bmp.md) file

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageDCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/NxLib/ImageDCG.cs)
