---
id: leaf-lcf
name: "Leaf LCF picture"
also_known_as: ["LCF", "LEAFCFL"]
kinds: ["raster"]
extensions: ["lcf"]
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

# Leaf LCF picture

A 24-bit picture with transparency from Windows visual novels of Leaf, a label of the Japanese company Aquaplus. Empty pixels take only one byte before packing.

## How to recognise it

Starts with the text `LEAFCFL` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `Leaf/ImageLFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFB.cs)
- [Verviewer, `LEAF LCF.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/LEAF%20LCF.cs). Its README says that GPT-5 wrote it in imitation of GARbro
- [VNLocalization, `LeafFormats.cs`](https://github.com/icey9527/VNLocalization/blob/7da8eefeb468a38b661474ecffa01ec228cdb9c5/WIN/ToHeartPSE/ToHeartPSE/Formats/LeafFormats.cs): reads and writes the files for a translation

## Samples

None recorded yet.

## Original software

- [To Heart PSE](https://archive.org/details/v30616_ToHeart_PSE) (Aquaplus, 2003, Windows): the PC version of the PlayStation game

The program VNLocalization, linked above, reads and writes LCF files for a translation of this game. The pictures are inside its `.pak` archives. It was not opened for this page.

## Related formats

- [Leaf LFF picture](../l/leaf-lff.md): the kind without transparency
- [Leaf LF2 picture](../l/leaf-lf2.md): where the packing is described

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `LEAFCFL` and a zero byte |
| 8 | 2 | left edge on the screen, with a sign |
| 10 | 2 | top edge, with a sign |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | place of the pixels in the file (24) |
| 20 | 4 | size of the unpacked data |

The pixels are packed as in [Leaf LF2 picture](../l/leaf-lf2.md). After unpacking, each pixel starts with its alpha:

- 0: the pixel is empty, and the next pixel follows at once;
- any other value: blue, green and red follow.

The bottom row is first. There can be more bytes after the last pixel; their use isn't known.

## Open questions and notes

- The bytes after the last pixel are kept as they are by VNLocalization when it writes a file.

## Sources

- Date: no source
- [GARbro, `Leaf/ImageLFB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Leaf/ImageLFB.cs)
- [Verviewer, `LEAF LCF.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/LEAF%20LCF.cs)
- [VNLocalization, `LeafFormats.cs`](https://github.com/icey9527/VNLocalization/blob/7da8eefeb468a38b661474ecffa01ec228cdb9c5/WIN/ToHeartPSE/ToHeartPSE/Formats/LeafFormats.cs)
