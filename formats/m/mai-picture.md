---
id: mai-picture
name: "MAI pictures (CM, AM and MSK)"
also_known_as: ["CMP", "AMP", "AMI", "MSK"]
kinds: ["raster"]
extensions: ["cmp", "amp", "ami", "msk"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# MAI pictures (CM, AM and MSK)

The pictures of MAI, an engine for Japanese visual novels. CM is a plain picture, AM a picture with a mask of its own, and MSK a mask in a file. All three can be packed with the same simple code.

## How to recognise it

- CM: starts with `CM`; the four bytes after it are the length of the file, and the byte at 0x0E is 1.
- AM: starts with `AM`; the four bytes after it are the length of the file, the byte at 0x16 is 1 or 2 and the one at 0x18 is 1.
- MSK: no signature; the first four bytes are the length of the file.

## Versions and variants

| Kind | Endings | Contents |
|---|---|---|
| CM | `cmp` | 8, 24 or 32 bits per pixel |
| AM | `amp`, `ami` | the same and an 8-bit mask |
| MSK | `msk` | 8-bit mask with colours |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives and turns the pictures into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMAI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MAI/ImageMAI.cs)
- [Crass, `MAI.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/MAI/MAI.cpp): dated May 2008; names some more fields

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the maker that GARbro names, Matsuri Kikaku, and for its games Girigiri Scoop, Chikan Sharyou, Hime Musha and Warusa.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

CM:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `CM` |
| 0x02 | 4 | length of the file |
| 0x06 | 2 | width |
| 0x08 | 2 | height |
| 0x0A | 2 | number of colours |
| 0x0C | 1 | bits per pixel: 8, 24 or 32 |
| 0x0D | 1 | 0 = plain; anything else = packed |
| 0x0E | 1 | 1 |
| 0x10 | 4 | start of the pixels |
| 0x14 | 4 | length of the pixels in the file |
| 0x20 | | colours, three bytes each: blue, green, red |

The bottom row comes first.

AM:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `AM` |
| 0x02 | 4 | length of the file |
| 0x06 | 4 | width and height (2 each) |
| 0x0A | 4 | width and height of the mask (2 each) |
| 0x0E | 4 | not known |
| 0x12 | 2 | number of colours |
| 0x14 | 1 | bits per pixel |
| 0x15 | 1 | 0 = plain; anything else = packed |
| 0x16 | 1 | 1 or 2 |
| 0x18 | 1 | 1 |
| 0x1A | 8 | start and length of the pixels |
| 0x22 | 8 | start and length of the mask |
| 0x2A | 1 | 0 = plain mask; anything else = packed |
| 0x30 | | colours, three bytes each: blue, green, red |

The picture has the bottom row first, the mask the top row first. With 24 and 32 bits the mask is the alpha channel. With 8 bits GARbro reads it differently: 0 is opaque, other values are multiplied by 17, and pixels with the colour red 0, green 254, blue 0 are transparent.

MSK:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | length of the file |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | 0 = plain, 1 = packed |
| 0x10 | 1024 | 256 colours: blue, green, red, unused |
| 0x410 | | pixels, top row first |

**Packing.** A control byte below 0x80 is a count: so many pixels follow as they are. For a control byte above 0x80, the low seven bits are the count, and one pixel follows that is repeated so many times. 0x80 would be a count of 0; GARbro treats it as an error. A pixel has one, three or four bytes, by the bits per pixel.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageMAI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MAI/ImageMAI.cs)
- [Crass, `MAI.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/MAI/MAI.cpp)
