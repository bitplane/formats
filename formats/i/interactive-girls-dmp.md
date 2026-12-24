---
id: interactive-girls-dmp
name: "Interactive Girls Club picture (DMP)"
also_known_as: ["IGC DMP"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["dmp"]
mime_types: []
platforms: ["DOS"]
developers: ["Interactive Girls Club"]
first_released: "<=1993"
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

# Interactive Girls Club picture (DMP)

A plain 256-colour picture from a set of adult DOS games sold by Interactive Girls Club. It is used for full screens and for smaller pieces.

## How to recognise it

The first byte is 1 and the second is 0 or 1. The four bytes at offset 6 are 0. The size of the file must be width x height plus 10, or plus 778 if the second byte is 1.

## Versions and variants

Pictures of 640x400 are cut into four files. Their names end in `-tl`, `-tr`, `-bl` and `-br`, for top left, top right, bottom left and bottom right. Only the `-tl` file has the palette.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads and writes it, and joins the four parts of a large picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the maker was found.

- [ModdingWiki: DMP Format](https://moddingwiki.shikadi.net/wiki/DMP_Format)
- [Engie File Converter: `FileImgIgcDmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileImgIgcDmp.cs). It agrees with the wiki

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | 1 if there is a palette, 0 if not |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 4 | 0 |
| 10 | 768 | palette, only if the second byte is 1: 256 colours of red, green, blue, each from 0 to 63 |
| 10 or 778 | width x height | pixels, 1 byte each, in rows from the top left |

Nothing is compressed.

## Open questions and notes

- The same games keep packed pictures ([GX2](../g/gx2.md)) inside archives (`.slb`, `.m3`). Engie File Converter reads those too.

## Sources

- [ModdingWiki: Interactive Girls Club](https://moddingwiki.shikadi.net/wiki/Interactive_Girls_Club) (year)
- [ModdingWiki: DMP Format](https://moddingwiki.shikadi.net/wiki/DMP_Format)
- [Engie File Converter: `FileImgIgcDmp.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Xtra/FileImgIgcDmp.cs)
