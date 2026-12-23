---
id: ati-tc-3dc-in-dds
name: "ATI TC / 3Dc in DDS"
also_known_as: ["3Dc", "ATI1", "ATI2", "DXN", "BC4", "BC5"]
kinds: ["texture"]
extensions: ["dds"]
mime_types: []
platforms: []
developers: ["ATI"]
first_released: "~2004"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ATI TC / 3Dc in DDS

Two ways, made by ATI, of packing textures inside DDS files. 3Dc is meant for normal maps, which store the direction of a surface instead of a colour. They are kinds of DDS and not a format of their own.

## How to recognise it

The file starts with `DDS ` like any DDS file, and has `ATI1` or `ATI2` at offset 84 in place of `DXT1` and the like.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `ATI1` | not found | One value per pixel; the same as BC4 | [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/DdsImagePlugin.py) |
| `ATI2` | not found | 3Dc: two values per pixel; the same as BC5 | [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/DdsImagePlugin.py), [Wikipedia](https://en.wikipedia.org/wiki/3Dc) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads |
| Pillow (DdsImagePlugin, ATI1 and ATI2 codes) | decodes the picture: also covered by the DDS row; the first pass had no reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: 3Dc](https://en.wikipedia.org/wiki/3Dc)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): the file format around them

## Technical specification

From Wikipedia. The picture is cut into blocks of 4 × 4 pixels. A block of one value has 8 bytes: the two ends of a range, one byte each, and 3 bits for each pixel, which choose one of 8 steps between them. 3Dc stores two such blocks, for two directions, so 16 bytes in all. The third direction is worked out from the other two.

## Open questions and notes

- Pillow's DDS reader lists the ATI1 and ATI2 codes, so this is a compression inside DDS that a library already reads

## Sources

- Date: no source
- <https://raw.githubusercontent.com/python-pillow/Pillow/main/src/PIL/DdsImagePlugin.py>
- [Wikipedia: 3Dc](https://en.wikipedia.org/wiki/3Dc)
