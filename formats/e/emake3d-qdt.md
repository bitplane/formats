---
id: emake3d-qdt
name: "Emake3D Galaxy 1 sliced model (QDT)"
also_known_as: [".qdt", "JieHe"]
kinds: ["raster"]
extensions: ["qdt"]
mime_types: []
platforms: []
developers: ["Emake3D"]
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
needs: ["date", "samples", "original software"]
---

# Emake3D Galaxy 1 sliced model (QDT)

The print file of the resin 3D printer Emake3D Galaxy 1. It is plain text: every layer is a list of upright lines, written as numbers.

## How to recognise it

The first line starts with `JieHe,` and ends with `FA`, for example `JieHe,50,` followed by the two sizes and `2,019,0,FA`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QDTFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/QDTFile.cs) in UVtools

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, and one web search was made. The [maker's site](https://www.emake3d.com/) shows its printers but no download of a program on the pages looked at.

## Related formats

- [Makerbase MDLP and GR1 sliced model](../m/makerbase-mdlp-gr1.md): also stores the layers as upright lines

## Technical specification

The parts of a line are separated by commas.

| Line | Meaning |
|---|---|
| `JieHe`, layer height in micrometres, height, width, three numbers, `FA` | header; both sizes in pixels, the height first |
| lines before the first layer | a small preview |
| a number | number of the layer, from 1 |
| `FB` | start of its lines |
| `x,y,on` | see below |
| `FC` | end of the layer |
| `FD` | end of all layers; the line after it is the number of layers |

**Lines.** An entry with `on` = 1 draws a line downwards; its `y` is the length. The entry with `on` = 0 before it moves to the start: its `y` counts from the end of the last line. When two such entries follow each other, the `y` of the second is counted from the top of the picture. The first entry of a layer has `on` = 0.

In every second layer (numbers 2, 4 and so on) the picture is mirrored from left to right. UVtools works out the column as width − x + 1.

## Open questions and notes

- The meaning of the three numbers in the header is not known to the reader.
- No second reader has been compared.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md)
- [QDTFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/QDTFile.cs)
