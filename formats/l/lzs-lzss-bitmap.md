---
id: lzs-lzss-bitmap
name: "LZS packed bitmap"
also_known_as: ["LZS"]
kinds: ["raster"]
extensions: ["lzs", "moo"]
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

# LZS packed bitmap

A [BMP](../b/bmp.md) picture, packed or plain, behind a short header with the word `LZSS`. It comes from Japanese games; GARbro's name for the maker of the second kind is Artifact, and it gives none for the first.

## How to recognise it

The file starts with `LZSS`.

## Versions and variants

| Kind | What is packed |
|---|---|
| `LZS` | 12 more bytes, then the BMP file |
| `LZS/MOO` | the BMP file only |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLZS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageLZS.cs), and [the second kind](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Artifact/ImageLZS.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game or maker for this format, so there was no name to search for.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `LZSS` |
| 0x04 | 4 | not used by GARbro |
| 0x08 | 4 | unpacked size |
| 0x0C | 4 | if any of the lowest three bits is set, the data are packed |
| 0x10 | | data |

A flag byte, read from the top bit, says for eight items whether each is a plain byte (1) or a number of two bytes (0). The low four bits of the number are n, the high twelve bits are the distance. Distance 1 is the byte just before; there is no window apart from the output.

- **Distance not 0:** copy n + 3 bytes from so far back. If n is 15, one more byte follows, and the length is that byte plus 18.
- **Distance 0:** n + 16 plain bytes follow. If n is 15, one more byte comes first, and the count is that byte plus 31.

## Open questions and notes

- The header doesn't tell the two kinds apart. GARbro tries both and looks for the start of a BMP file.

## Sources

- Date: no source
- [GARbro, `ImageLZS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ImageLZS.cs)
- [the second kind](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Artifact/ImageLZS.cs)
