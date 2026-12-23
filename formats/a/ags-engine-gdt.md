---
id: ags-engine-gdt
name: "AGS engine GDT"
also_known_as: ["CsWare GDT", "DA1"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gdt", "da1"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["agsEngineGDTImage"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# AGS engine GDT

Pictures from older Japanese computer games made by CsWare, as named by GARbro, which calls the game engine "AGS". This does not appear to be Adventure Game Studio, a different engine with the same initials.

## How to recognise it

The first four bytes are `DA1` and a zero (`44 41 31 00`). The extensions are `.gdt` and `.da1`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GARbro | decodes the picture: header DA1, four planes, with or without a palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `CsWare/ImageGDT.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/CsWare/ImageGDT.cs), the source this layout comes from

## Samples

- [dexvert samples: agsEngineGDTImage](https://sembiance.com/fileFormatSamples/image/agsEngineGDTImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From GARbro's source. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `DA1`, 0 |
| 8 | 1 | left position, in units of 8 pixels |
| 9 | 1 | width, in units of 8 pixels |
| 10 | 2 | top position |
| 12 | 2 | height |
| 15 | 1 | flags: 80 (hexadecimal) means there is a palette; if 40 is not set, the packing works on two columns at a time |

The palette is next, if there is one, then four 2-byte lengths and four packed bit planes, which together give 16 colours. Without a palette GARbro shows shades of grey.

## Open questions and notes

- The survey described this as Adventure Game Studio and took the date limit of 1997 from it. GARbro's source files it under CsWare, so both were removed.

## Sources

- Date: no source
- <https://github.com/morkt/GARbro/blob/master/ArcFormats/CsWare/ImageGDT.cs>
- [GARbro: `CsWare/ImageGDT.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/CsWare/ImageGDT.cs)
