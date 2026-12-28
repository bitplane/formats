---
id: illusion-ema
name: "Illusion EMA picture"
also_known_as: ["EMA"]
kinds: ["raster", "texture"]
extensions: ["ema"]
mime_types: []
platforms: ["Windows"]
developers: ["Illusion"]
first_released: "<=2007"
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

# Illusion EMA picture

A [BMP](../b/bmp.md) or [TGA](../t/tga.md) picture with a few bytes put in front, from the 3D games of the Japanese maker Illusion. The bytes give the size and say which of the two it is.

## How to recognise it

There is no signature. After eight bytes comes the text `.bmp` or `.tga` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | takes the EMA files out of `.pp` archives and removes the bytes in front |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEMA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Illusion/ImageEMA.cs)
- [Crass, `Illusion.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Illusion/Illusion.cpp): the same bytes in front, any ending; dated November 2007

## Samples

None recorded yet.

## Original software

No game is linked yet: archive.org has several games by Illusion, but it isn't known which of them hold this format. The web archive has some old demos from the maker's site, illusion.jp, but what they hold isn't known either.

## Related formats

- [BMP](../b/bmp.md), [TGA](../t/tga.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width |
| 0x04 | 4 | height |
| 0x08 | 5 | `.bmp` or `.tga`, then a zero byte |
| 0x0D | | the picture file |

- **BMP:** GARbro ignores the first two bytes of the picture file and puts `BM` in their place.
- **TGA:** with 32 bits per pixel, GARbro takes the four bytes of a pixel as alpha, blue, green, red, where a normal TGA file has blue, green, red, alpha.

## Open questions and notes

- Crass only takes the front away, so it doesn't show whether the two changes above are needed for all files.

## Sources

- [GARbro, `ImageEMA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Illusion/ImageEMA.cs)
- [Crass, `Illusion.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/Illusion/Illusion.cpp)
