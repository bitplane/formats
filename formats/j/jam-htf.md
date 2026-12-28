---
id: jam-htf
name: "Jam HTF picture"
also_known_as: ["HTF"]
kinds: ["raster"]
extensions: ["htf"]
mime_types: []
platforms: ["Windows"]
developers: ["Jam"]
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

# Jam HTF picture

A Windows bitmap packed with a Huffman code, from the visual novel maker Jam.

## How to recognise it

There is no signature. GARbro goes by the ending `.htf` and by the letters `BM` at the start of the unpacked data.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHTF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Jam/ImageHTF.cs): the header
- [GARbro, `HuffmanCompression.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HuffmanCompression.cs): the packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by Jam. GARbro doesn't name a game for the format.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

- Offset 0, 4 bytes: length of the unpacked file, low byte first.
- Offset 4: the packed data. The bits are read from the highest one of each byte.

The code tree comes first. Bit 1 = a branch: its 0 side follows, then its 1 side, each stored in the same way. Bit 0 = a leaf: 8 bits with the value of the byte follow. After the tree come the codes. From the top of the tree, a bit 0 goes to the 0 side and a bit 1 to the 1 side, until a leaf is reached.

The result is a whole [BMP](../b/bmp.md) file.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageHTF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Jam/ImageHTF.cs)
- [GARbro, `HuffmanCompression.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HuffmanCompression.cs)
