---
id: yuka-ykg
name: "Yuka YKG picture"
also_known_as: ["YKG000"]
kinds: ["raster"]
extensions: ["ykg"]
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

# Yuka YKG picture

A BMP or PNG picture with a header in front, for the Japanese visual novel engine Yuka. The header can point to a list of areas in the picture.

## How to recognise it

The file starts with `YKG000`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows files that aren't encrypted |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns files with the mixed PNG inside into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageYKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Yuka/ImageYKG.cs)
- [arc_unpacker, `ykg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/yuka_script/ykg_image_decoder.cc): with the list of areas

## Samples

None recorded yet.

## Original software

Not found. GARbro names games with the engine. Four of them, Aozora no Mieru Oka, HoneyComing, PriministAr and Semiramis no Tenbin, were looked for in the titles of archive.org, which has only the music of the first. The web archive's index has no trial from the makers' sites feng.jp and hook-net.jp.

## Related formats

- [PNG](../p/png.md) and [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 6 | `YKG000` |
| 0x06 | 2 | 0 = not encrypted |
| 0x08 | 4 | length of the header: 64 |
| 0x28 | 4 | place of the picture; 0 = right after the header |
| 0x2C | 4 | length of the picture; 0 = up to the end |
| 0x38 | 4 | place of the areas |
| 0x3C | 4 | length of the areas |

The picture is a BMP or a PNG. In some files the PNG has its first letters mixed: it starts with 89 `GNP`, and putting back 89 `PNG` makes it a normal file.

Each area has 64 bytes: x, y, width and height with 4 bytes each, and 48 bytes that aren't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageYKG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Yuka/ImageYKG.cs)
- [arc_unpacker, `ykg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/yuka_script/ykg_image_decoder.cc)
