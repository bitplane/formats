---
id: west-vision-syg
name: "West Vision SYG picture"
also_known_as: ["Risa SYG"]
kinds: ["raster"]
extensions: ["syg"]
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

# West Vision SYG picture

A plain 24-bit picture with an optional mask, from Japanese visual novels. GARbro calls the engine Risa, and arc_unpacker has it under the maker West Vision.

## How to recognise it

The file starts with `$SYG`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it with its transparency |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG, without the transparency |
| [arc_conv](https://github.com/amayra/arc_conv) | turns it into TGA, with the transparency |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSYG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Risa/ImageSYG.cs)
- [arc_unpacker, `syg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/west_vision/syg_image_decoder.cc)
- [arc_conv, `conv_syg.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_syg.asm)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for the maker's name, for the engine's name and for two of the games that GARbro names with it, Osen Byoutou and Machina no Kiseki. The web archive's index has only a page of 2024 under west-vision.com, and no program.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `$SYG` |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x1C | 4 | start of the mask, counted from 0x20; 0 = no mask |
| 0x20 | | pixels |

The other bytes aren't known. A pixel is blue, green, red, with the top row first. The mask comes right after the pixels and has one alpha byte per pixel. Rows aren't filled up.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageSYG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Risa/ImageSYG.cs)
- [arc_unpacker, `syg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/west_vision/syg_image_decoder.cc)
- [arc_conv, `conv_syg.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_syg.asm)
