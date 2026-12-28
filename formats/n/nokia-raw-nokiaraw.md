---
id: nokia-raw-nokiaraw
name: "Nokia raw (NOKIARAW)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["mobile phones"]
developers: ["Nokia"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader"]
---

# Nokia raw (NOKIARAW)

Raw sensor data from a Nokia camera phone. After a header of a few hundred bytes the light values of the sensor follow, one colour per pixel.

## How to recognise it

The file starts with `NOKIARAW`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LibRaw](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/identify.cpp) | library for camera raw files, used by many photo programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [identify.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/identify.cpp) of LibRaw: the header
- [decoders_dcraw.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/decoders/decoders_dcraw.cpp) of LibRaw: `nokia_load_raw`, the packed pixels

## Samples

None recorded yet.

## Original software

There is no original program: the phone writes the data itself.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. This comes from LibRaw, which reads only these fields:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 8 | `NOKIARAW` |
| 300 | 4 | offset of the pixels |
| 304 | 4 | size of the pixels in bytes |
| 308 | 2 | width |
| 310 | 2 | height |

The bits per pixel aren't written. LibRaw works them out: size × 8 / (width × height), without the rest. It reads 8 and 10. If the data has more rows than the height says, the extra rows stand at the top and aren't part of the picture.

**8 bits:** one byte per pixel.

**10 bits:** four pixels in 5 bytes. The bytes are stored in groups of four in reverse order, so each group must be turned round first. After that, the first 4 bytes are the upper 8 bits of the four pixels. The fifth byte has the lowest 2 bits of each, with the first pixel in the lowest bits.

**Colours:** the first row of the picture starts with green, red; the second with blue, green.

## Open questions and notes

- LibRaw's list of cameras names several Nokia phones, such as the N95 and the X2, but doesn't say which of them wrote this format.

## Sources

- Date: no source
- [identify.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/metadata/identify.cpp)
- [decoders_dcraw.cpp](https://github.com/LibRaw/LibRaw/blob/a8f6488f4403ea3bd8d7ec6b16e904b2e82b89b3/src/decoders/decoders_dcraw.cpp)
- Platform: LibRaw's list of cameras has Nokia phones, such as the N95 and the X2
