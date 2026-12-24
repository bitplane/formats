---
id: kogado-lsg
name: "Kogado LSG picture"
also_known_as: ["LSG"]
kinds: ["raster"]
extensions: ["lsg"]
mime_types: []
platforms: ["Windows"]
developers: ["Kogado Studio"]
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

# Kogado LSG picture

A plain bitmap that GARbro lists as a picture format of Kogado, a Japanese maker of games for Windows. Its palette is in another file.

## How to recognise it

The file starts with `BM` and two zero bytes. In a [Windows BMP](../b/bmp.md) file the size of the file starts at the third byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageLSG.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Kogado Studio LPG picture](../k/kogado-lpg.md)
- [Hypatia WBM picture](../h/hypatia-wbm.md): GARbro keeps it in the same group

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `BM`, 0, 0 |
| 0x04 | size of the pixels |
| 0x08 | bits per pixel: 8 or 24 |
| 0x0C | width |
| 0x10 | height |
| 0x14 | pixels |

The pixels aren't packed; the top row comes first. With 24 bits the order is blue, green, red. With 8 bits a pixel is the number of a colour. The palette is in a file with the same name and the ending `.pal`, or in `base.pal`: 256 colours of red, green and blue, one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageLSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageLSG.cs)
