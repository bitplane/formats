---
id: gsx-k4
name: "GSX K4 picture"
also_known_as: ["K4"]
kinds: ["raster", "animation"]
extensions: ["k4"]
mime_types: []
platforms: ["Windows"]
developers: ["Toyo GSX", "Mirai"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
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

# GSX K4 picture

A picture in full colour of the visual novel engine GSX, with one or more frames and an optional mask.

## How to recognise it

The file starts with `K4` and the bytes 01 02.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first frame |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageK4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gsx/ImageK4.cs): header, unpacking and masks

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GSX K2 bitmap](../g/gsx-k2.md): the older format, with almost the same packing

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `K4`, 01, 02 |
| 0x04 | 4 | width, height, 2 bytes each |
| 0x0B | 1 | kind of the mask: FE or FF |
| 0x0C | 2 | number of frames |
| 0x0F | 1 | bits per pixel |
| 0x30 | | first frame |

**Frame.** The offsets here count from the start of the frame:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width, height, 2 bytes each |
| 0x0C | 2 | bits per pixel: 24 or 32 |
| 0x0E | 2 | flags: bit 0 = the bytes are differences |
| 0x14 | 4 | where the mask is, 0 = none |
| 0x24 | 4 | length of the control bits + 16 |
| 0x28 | | control bits, then data bits |

The bytes that are left out in both tables aren't known, and neither is the place of further frames.

**Packing.** The two streams of bits and the codes are those of [GSX K2 bitmap](../g/gsx-k2.md). If bit 0 of the flags is set, there are two changes:

- A plain byte has 9 data bits instead of 8. Its value plus 1 is added to the byte one pixel before. Only the lowest 8 bits of the sum count. In the first pixel the lowest 8 bits of the value are the byte itself, without the 1.
- A copy repeats the differences, not the bytes: each new byte is the byte one pixel before it, plus the byte at the source, minus the byte one pixel before the source. In the first pixel it is a normal copy.

The pixels are blue, green, red (and an unused byte with 32 bits). The rows are filled up to a multiple of 4 bytes, and the bottom row comes first.

**Mask.** Its top row comes first.

- FF: a list with one 4-byte place for each row, counted from the start of the mask. Each row has pairs of a value and a count. The opacity goes from 0 to 128.
- FE: one bit per pixel, the lowest bit of a byte first. 1 = solid. Each row starts at a new byte.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageK4.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Gsx/ImageK4.cs)
