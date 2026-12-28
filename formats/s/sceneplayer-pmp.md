---
id: sceneplayer-pmp
name: "ScenePlayer PMP picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pmp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2004"
date_basis: "sourced limit: the release of the game Nyuukan Nurse, 30 January 2004, as given on archive.org"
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

# ScenePlayer PMP picture

A [BMP](../b/bmp.md) file packed with zlib and lightly hidden, from the Japanese visual novel engine ScenePlayer.

## How to recognise it

There is no signature. The first byte is 0x59, which is the usual first byte of zlib data after the change described below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |
| [arc_conv](https://github.com/amayra/arc_conv) | turns it into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScenePlayer/ImagePMP.cs)
- [arc_unpacker, `pmp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/scene_player/pmp_image_decoder.cc)
- [arc_conv, `conv_pmp.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_pmp.asm)

## Samples

None recorded yet.

## Original software

Not found. GARbro's list of games names Eraburu, Fuurin no Uta, Nyuukan Nurse and two others. archive.org was searched by title and has none of them, only the [opening film of Nyuukan Nurse](https://archive.org/details/nn_demo), which gives 30 January 2004 as the day the game came out.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

Every byte of the file is combined with 0x21 by exclusive or. The result is one zlib stream, and unpacking it gives a BMP file. There is no header.

## Open questions and notes

None recorded yet.

## Sources

- Date: [item with the opening film of Nyuukan Nurse](https://archive.org/details/nn_demo), whose description says that its date is the day the game was released
- [GARbro, `ImagePMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScenePlayer/ImagePMP.cs)
- [arc_unpacker, `pmp_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/scene_player/pmp_image_decoder.cc)
- [arc_conv, `conv_pmp.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_pmp.asm)
