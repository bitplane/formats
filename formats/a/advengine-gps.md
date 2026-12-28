---
id: advengine-gps
name: "ADVEngine GPS"
also_known_as: ["GP2", "CMP"]
kinds: ["raster"]
extensions: ["gps", "gp2", "cmp"]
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

# ADVEngine GPS

A Windows bitmap packed with runs, with LZSS or with both, from visual novels that run on a program called ADVEngine. Its maker isn't named in the source; GARbro keeps it in a folder with Abel's formats.

## How to recognise it

Starts with `GPS` or `GP2` and a zero byte. In one kind of `GPS` file the next four bytes are all `CC`.

## Versions and variants

| Kind | What differs |
|---|---|
| `GPS` | header of 41 bytes |
| `GPS` with `CC CC CC CC` at offset 4 | header of 25 bytes; always LZSS |
| `GP2` | header of 41 bytes; the unpacked size is stored with all its bits turned round |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGPS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abel/ImageGPS.cs): both headers and the packing.
- [Crass, `ADVEngineMoon.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ADVEngineMoon/ADVEngineMoon.cpp): the long header with two more fields, the same packing, and a wrapper

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for Thanatos no Koi, the game that GARbro names.

## Related formats

- [Abel CBF](abel-cbf.md): from the same folder of GARbro
- [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers are little-endian, 4 bytes each unless noted.

| Offset | Meaning in the long header |
|---|---|
| 0 | signature |
| 4 | -1 in Crass's notes |
| 8 | date and time as a Windows FILETIME, 8 bytes |
| 16 | packing, 1 byte |
| 17 | unpacked size; in `GP2`, take -1 minus this number |
| 21 | packed size |
| 25 | width |
| 29 | height |
| 41 | data |

In the short header the unpacked size is at 9, the packed size at 13 and the data at 25. The bytes not listed are skipped by both readers.

| Packing | Data |
|---|---|
| 0 | the bitmap as it is |
| 1 | runs |
| 2 | LZSS |
| 3 | runs, then LZSS |

What comes out is a whole BMP file with its header.

**Wrapper:** Crass also knows files that start with `CMP` (8 bytes with the zeroes). The 4 bytes after that say where in the file a `GPS` header stands.

**Runs:** three bytes, then a count of how often these three stand there in all. A count of 0 means once in GARbro and not at all in Crass. **LZSS:** window of 4,096 bytes filled with zeroes, writing from 0xFEE, flag bits from the lowest with 1 for a plain byte, copies in two bytes (12 bits of place, 4 bits of length less 3).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGPS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Abel/ImageGPS.cs)
- [Crass, `ADVEngineMoon.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/ADVEngineMoon/ADVEngineMoon.cpp)
