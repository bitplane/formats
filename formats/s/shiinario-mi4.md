---
id: shiinario-mi4
name: "ShiinaRio MI4 picture"
also_known_as: ["MI4", "MAI4"]
kinds: ["raster"]
extensions: ["mi4"]
mime_types: []
platforms: ["Windows"]
developers: ["STUDIO Yoshikun"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# ShiinaRio MI4 picture

A packed 24-bit picture of the Japanese visual novel engine ShiinaRio (椎名里緒). Two versions of the packing exist, and the file doesn't say which one it uses.

## How to recognise it

The file starts with `MAI4`, followed by four zero bytes.

## Versions and variants

| Version | Engine, by OpenShiina's notes |
|---|---|
| first | 2.02 |
| second | 2.10 and later |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both; it tries the second version first, and the first one if that fails |
| [OpenShiina](https://github.com/kagaminehaku/OpenShiina) | reads both versions |
| [shiinario_rs](https://github.com/asukaminato0721/shiinario_rs) | a new engine for the games; its repository has a file with instructions for AI helpers (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMI4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageMI4.cs)
- [OpenShiina, `Mi4.h`](https://github.com/kagaminehaku/OpenShiina/blob/b22c4f34634f555a68633c76bee3c679b3382a02/native/src/formats/Mi4.h): which engine uses which version; the code comes from GARbro
- [Crass, `RioShiina.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/RioShiina/RioShiina.cpp): only the header

## Samples

None recorded yet.

## Original software

- [Sorcery Jokers All Ages Version](https://store.steampowered.com/app/703730), Windows, 2018, by 3rdEye and MangaGamer: sold at Steam. [GARbro's list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) has Sorcery Jokers with version 2.50 of the engine

The same list names many more games with the engine, among them Draculius (2.38) and Helter Skelter (2.40). Which of them hold MI4 files is not said. The titles tried at archive.org weren't there.

## Related formats

- [ShiinaRio S25 picture](../s/shiinario-s25.md): pictures with alpha of the same engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `MAI4` |
| 0x04 | 4 | 0 |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | | data |

Control bits and plain bytes are mixed. Bits are taken from 4-byte numbers, from the highest bit down. The next number is loaded as soon as the last bit of the one before is used. Plain bytes are read from the place just after the last number loaded.

The top row comes first, and a pixel is written as blue, green, red. Each code sets the current colour, which starts as black, and writes one pixel. Differences are in the order blue, green, red and are added to the current colour.

| Code | First version | Second version |
|---|---|---|
| `1` | the colour stays | the same |
| `01` | three plain bytes with the colour | the same |
| `001` | three 2-bit values, each minus 1. If the first is 3: the pixel above | the same, and if the second is 3: one more bit, 1 = the pixel above left, 0 = the pixel above right |
| `0001` | three 3-bit values, each minus 3. If the first is 7: the pixel above right | the same, but if the first is 7: the pixel above, plus three more 3-bit values, each minus 3 |
| `00001` | three 4-bit values, each minus 7. If the first is 15: the pixel above left | the same without the special value |
| `00000` | three 5-bit values, each minus 15 | the same |

## Open questions and notes

- A file of the first version can be read as the second without an error and then gives noise, so trying one after the other isn't safe.
- The Crass plug-in is dated 15 February 2009.

## Sources

- [GARbro, `ImageMI4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageMI4.cs)
- [OpenShiina, `Mi4.h`](https://github.com/kagaminehaku/OpenShiina/blob/b22c4f34634f555a68633c76bee3c679b3382a02/native/src/formats/Mi4.h)
- [Crass, `RioShiina.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/RioShiina/RioShiina.cpp)
