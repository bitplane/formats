---
id: bruns-eenc
name: "Bruns EENC"
also_known_as: ["EENC", "EENZ", "BRS"]
kinds: ["raster"]
extensions: ["brs", "png", "bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Bruns"]
first_released: "<=2006"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Bruns EENC

PNG and BMP pictures that are lightly scrambled, from the visual novel system Bruns. Some files keep the ending of the picture inside.

## How to recognise it

Starts with `EENC` or `EENZ`.

## Versions and variants

| Signature | Content |
|---|---|
| `EENC` | the scrambled picture |
| `EENZ` | a scrambled zlib stream that holds the picture |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [brunsdec](https://github.com/Bioruebe/brunsdec) | turns `EENC` files into PNG |
| brs2png by asmodean | turned `EENC` files into PNG; its site is gone |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEENC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bruns/ImageEENC.cs): both kinds
- [brunsdec, `Main.hx`](https://github.com/Bioruebe/brunsdec/blob/6ea434194ecfc18df39cd7a4d5267308d2e7f1c1/src/Main.hx) and its [`README.md`](https://github.com/Bioruebe/brunsdec/blob/6ea434194ecfc18df39cd7a4d5267308d2e7f1c1/README.md): unscrambles `EENC` with the same key. The author adds that `EENZ` is mostly used for fonts and for text such as settings and the data of levels
- [brs2png by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/brs2png.html): came with its source, which reads `EENC` in the same way; the oldest game named is from October 2006

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the system and for games that [GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) and [brs2png](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/brs2png.html) name, without a result.

## Related formats

- [PNG](../p/png.md) and [BMP](../b/bmp.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `EENC` or `EENZ` |
| 4 | 4 | length of the picture, little-endian |
| 8 | | scrambled data |

The key has 4 bytes: the length combined by exclusive or with a number that is the same for all files. It stands in the sources. Each group of 4 bytes from offset 8 is combined with the key by exclusive or.

## Open questions and notes

None recorded yet.

## Sources

- Date limit: the archived page of brs2png
- [GARbro, `ImageEENC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bruns/ImageEENC.cs)
- [brs2png by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/brs2png.html)
- [brunsdec, `Main.hx`](https://github.com/Bioruebe/brunsdec/blob/6ea434194ecfc18df39cd7a4d5267308d2e7f1c1/src/Main.hx)
