---
id: ipac-ies
name: "IPAC IES picture"
also_known_as: ["IES", "IES2"]
kinds: ["raster"]
extensions: ["ies"]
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

# IPAC IES picture

Plain pictures from Japanese games. GARbro names them after the archives they are found in, which start with `IPAC`; it also has the name "BaseUnit" for the group.

## How to recognise it

One kind starts with `IES2`. The other has no signature: bytes 12 to 15 are zero, and the file is 1,044 bytes longer than its pixels.

## Versions and variants

| Kind | Bits per pixel |
|---|---|
| `IES2` | 8, or 24 with alpha apart |
| without signature | 8, or 32 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIES.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ipac/ImageIES.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the games that GARbro names, among them Nounai Kanojo, Chichi Ninja and Osananajimi wa Bed Yakuza!.

## Related formats

- [BMP](../b/bmp.md): has the same order of the colours in a pixel

## Technical specification

Numbers have four bytes, low byte first.

| | `IES2` | without signature |
|---|---|---|
| width | 0x08 | 0x00 |
| height | 0x0C | 0x04 |
| bits per pixel | 0x10 | 0x08 |
| palette | 0x20 | 0x14 |
| pixels | 0x420 | 0x414 |

The palette has 256 colours of red, green, blue and an unused byte. Its place is kept free when the picture doesn't need one. Nothing is packed, and the top row comes first.

- **8 bits:** the number of a colour.
- **24 bits:** blue, green, red; behind the last pixel comes one alpha byte for each pixel of the whole picture.
- **32 bits:** blue, green, red, alpha.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageIES.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ipac/ImageIES.cs)
