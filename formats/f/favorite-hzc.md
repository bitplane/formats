---
id: favorite-hzc
name: "Favorite HZC picture"
also_known_as: ["HZC", "HZC1", "NVSG"]
kinds: ["raster"]
extensions: ["hzc", "nvsg"]
mime_types: []
platforms: ["Windows"]
developers: ["Favorite (Favorite View Point)"]
first_released: "<=2012"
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

# Favorite HZC picture

The picture of FVP, the engine of the Japanese maker Favorite. It has two layers: `hzc1` is a packed block with a small header, and `NVSG` describes the picture in it. GARbro uses the ending `.hzc`, nvsg_pack `.nvsg`.

## How to recognise it

The file starts with `hzc1`; `NVSG` stands at offset 12.

## Versions and variants

| Type | Contents |
|---|---|
| 0 | 24 bits |
| 1 | 32 bits with alpha |
| 2 | several pictures of the same size, 32 bits with alpha |
| 3 | 8 bits, grey |
| 4 | one byte per pixel that is only 0 or 1 |

GARbro also knows a newer kind that has a [TLG](../t/tlg-kirikiri.md) picture inside the same frame.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, also the newer kind with a TLG |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | unpacks it to PNG |
| [nvsg_pack](https://github.com/xmoezzz/rfvp/tree/1f0c2795f26e3a7d705980f7de2a8891a513281c/crates/nvsg_pack) | unpacks all five types and packs PNG files again. It belongs to rfvp, a rebuild of the engine; 22 of the last 300 commits are marked as written with an AI |
| [ExtractGames](https://github.com/Kerisa/ExtractGames) | unpacks archives of the engine with their pictures |
| exfavbin by asmodean | unpacked archives and pictures; it came with its source. The site is gone, the page is archived |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_unpacker, `nvsg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fvp/nvsg_image_decoder.cc): the five types
- [GARbro, `ImageHZC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Favorite/ImageHZC.cs): the types and the newer kind with a TLG
- [nvsg_pack, `main.rs`](https://github.com/xmoezzz/rfvp/blob/1f0c2795f26e3a7d705980f7de2a8891a513281c/crates/nvsg_pack/src/main.rs): also writes the format, with names for most fields
- [ExtractGames, `Favorite.cpp`](https://github.com/Kerisa/ExtractGames/blob/b98e884c2cefb319159fc75a22e2b7690a54bbc1/FAVORITE/FAVORITE/Favorite.cpp): one more reader
- [asmodean, exfavbin](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfavbin.html): archived page of the tool (2012)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TLG (KiriKiri)](../t/tlg-kirikiri.md): the picture inside the newer kind

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `hzc1` |
| 0x04 | 4 | unpacked size |
| 0x08 | 4 | size of the next header, 0x20 |
| 0x0C | 4 | `NVSG` |
| 0x10 | 2 | not known |
| 0x12 | 2 | type |
| 0x14 | 2 | width |
| 0x16 | 2 | height |
| 0x18 | 2 | x position |
| 0x1A | 2 | y position |
| 0x1C | 4 | two numbers that nvsg_pack calls u and v |
| 0x20 | 4 | number of pictures (type 2) |
| 0x24 | 8 | not known |
| 0x2C | | the pixels, packed with zlib |

Unpacked, the rows go from top to bottom without filling. The colours are blue, green, red and, with 32 bits, alpha. The pictures of type 2 follow each other. nvsg_pack multiplies the colours with their alpha before it packs a picture.

**Newer kind.** At 0x2C stands a TLG picture instead of the zlib data. A `d` and a file name that ends with a zero byte may come before it. Then the picture is only a difference that is laid over the picture with that name.

## Open questions and notes

None recorded yet.

## Sources

- [arc_unpacker, `nvsg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/fvp/nvsg_image_decoder.cc)
- [GARbro, `ImageHZC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Favorite/ImageHZC.cs)
- [nvsg_pack, `main.rs`](https://github.com/xmoezzz/rfvp/blob/1f0c2795f26e3a7d705980f7de2a8891a513281c/crates/nvsg_pack/src/main.rs)
- [ExtractGames, `Favorite.cpp`](https://github.com/Kerisa/ExtractGames/blob/b98e884c2cefb319159fc75a22e2b7690a54bbc1/FAVORITE/FAVORITE/Favorite.cpp)
- [asmodean, exfavbin](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfavbin.html)
