---
id: valkyria-odn-picture
name: "Valkyria ODN picture"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Valkyria"]
first_released: "<=2008"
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

# Valkyria ODN picture

A picture without a header, packed with runs of equal pixels, inside the ODN archives of the visual novel engine that GARbro and Crass call Valkyria.

## How to recognise it

There is no signature and no header. Pictures are known by the first four letters of their names in the archive.

## Versions and variants

| Names start with | Pixels |
|---|---|
| `back`, `phii`, `psss` | blue, green, red |
| `data`, `codn`, `cccc`, `fund`, `puni`, `wind` | blue, green, red, alpha |

Crass knows only `back`, `phii` and `data`. GARbro tries the other kind of pixel if the first gives no known size.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it from inside the archive |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP; dated August 2008 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ArcODN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ArcODN.cs): archive and picture
- [Crass, `VALKYRIA.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/VALKYRIA/VALKYRIA.cpp)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name Valkyria. A web search found no site of the maker; valkyria.jp belongs to a game series of Sega.

## Related formats

- [Valkyria MG2 picture](../v/valkyria-mg2.md) and [Valkyria MAL mask](../v/valkyria-mal.md): pictures with a header, for the same engine

## Technical specification

A flag byte, read from the lowest bit, belongs to the next eight pixels. Each pixel is stored in full with 3 or 4 bytes. If its bit is 1, two more bytes follow, the high byte first, with the number of extra times to write the pixel. Runs go on over the ends of rows, and the bottom row comes first.

The size isn't in the file. It follows from the number of pixels after unpacking. GARbro knows these sizes: 1024 × 768, 1024 × 512, 1024 × 256 (only `wind`), 800 × 600, 640 × 480, 512 × 512, 400 × 600 and 400 × 200. Crass tries 640 × 480 and 800 × 600.

## Open questions and notes

- Crass multiplies every byte by 255 and divides it by 256 after unpacking, and says it isn't sure whether that was also done at 640 × 480. GARbro doesn't do it.

## Sources

- [GARbro, `ArcODN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Valkyria/ArcODN.cs)
- [Crass, `VALKYRIA.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/VALKYRIA/VALKYRIA.cpp)
