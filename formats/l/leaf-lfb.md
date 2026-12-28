---
id: leaf-lfb
name: "Leaf LFB picture"
also_known_as: ["LFB"]
kinds: ["raster"]
extensions: ["lfb"]
mime_types: []
platforms: ["Windows"]
developers: ["Leaf (Aquaplus)"]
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
needs: ["date", "samples", "documentation"]
---

# Leaf LFB picture

A packed BMP file from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. Two kinds hold pixels in a way that isn't usual for BMP, with alpha first.

## How to recognise it

There is no text to go by. The first four bytes are the unpacked size, and after unpacking the data start with `BM`.

## Versions and variants

| Bits in the BMP header | What a pixel is |
|---|---|
| 16 | alpha, number of a palette colour |
| 32 | alpha, blue, green, red |
| other | as in an ordinary BMP |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | unpacks the file and shows the BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Leaf/ImageLFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFB.cs): with the three kinds, also [Leaf LCF picture](../l/leaf-lcf.md) and [Leaf LFF picture](../l/leaf-lff.md)
- [Verviewer, `LEAF LFB.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/LEAF%20LFB.cs). Its README says that GPT-5 wrote it in imitation of GARbro
- [arc_unpacker, `lfb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lfb_image_decoder.cc): the packing
- [VNLocalization, `LeafFormats.cs`](https://github.com/icey9527/VNLocalization/blob/7da8eefeb468a38b661474ecffa01ec228cdb9c5/WIN/ToHeartPSE/ToHeartPSE/Formats/LeafFormats.cs): reads and writes the files for a translation

## Samples

None recorded yet.

## Original software

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game

The program VNLocalization, linked above, reads and writes LFB files for a translation of this game. The pictures are inside its `.pak` archives. It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): what is inside
- [Leaf LF2 picture](../l/leaf-lf2.md): a picture with the same packing

## Technical specification

All numbers have the low byte first.

A u32 with the unpacked size, then the packed data. The packing is the one described for [Leaf LF2 picture](../l/leaf-lf2.md). The result is a BMP file with a file header of 14 bytes and a picture header of 40 bytes. When the height is positive the bottom row is first.

- **16 bits:** a palette of 256 colours with four bytes each (blue, green, red, unused) follows the headers, and the pixels start at 1,078. Each has two bytes: alpha, then the number of the colour. A program that takes this for 16-bit colour shows nonsense.
- **32 bits:** each pixel is alpha, blue, green, red.
- **Other depths:** an ordinary BMP.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `Leaf/ImageLFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFB.cs)
- [Verviewer, `LEAF LFB.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/LEAF%20LFB.cs)
- [arc_unpacker, `lfb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/leaf/leafpack_group/lfb_image_decoder.cc)
- [VNLocalization, `LeafFormats.cs`](https://github.com/icey9527/VNLocalization/blob/7da8eefeb468a38b661474ecffa01ec228cdb9c5/WIN/ToHeartPSE/ToHeartPSE/Formats/LeafFormats.cs)
