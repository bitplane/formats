---
id: xuse-4ag-png
name: "Xuse 4AG obfuscated PNG"
also_known_as: ["P/4AG"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Xuse"]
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

# Xuse 4AG obfuscated PNG

A PNG picture without its first two bytes, from visual novels of the Japanese maker Xuse (also Eternal).

## How to recognise it

The file starts with 4E 47 0D 0A, which is `NG` and the line end of the PNG signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Xuse/ImageP.cs)

## Samples

None recorded yet.

## Original software

- [Omoide no Photograph](https://archive.org/details/omoide-no-photograph), Xuse, 1999, Windows, for adults. Changed copy: patched for newer Windows in 2022; no unchanged copy was found. Not checked that it has this format.

## Related formats

- [PNG](../p/png.md): the picture itself

## Technical specification

Put the two bytes 89 50 in front, and the file is a normal PNG. Nothing else is changed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Xuse/ImageP.cs)
