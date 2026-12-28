---
id: digital-monkey-pkt
name: "Digital Monkey PKT picture"
also_known_as: ["PKT", "PKT10", "PKT20", "PKT99"]
kinds: ["raster"]
extensions: ["pkt", "msk"]
mime_types: []
platforms: ["Windows"]
developers: ["Digital Monkey"]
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

# Digital Monkey PKT picture

A picture of the visual novel maker Digital Monkey: with 256 colours, in full colour, or only a mask. The mask is packed with runs.

## How to recognise it

The file starts with `PKT10`, `PKT20` or `PKT99` and a zero.

## Versions and variants

| Signature | Content |
|---|---|
| `PKT10` | 256 colours, with or without a mask |
| `PKT20` | full colour, with or without a mask |
| `PKT99` | only a mask |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePKT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/DigitalMonkey/ImagePKT.cs): header, pixels and mask

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and its game Kono Sora ga Tsuieru Toki ni. No address of the maker was found.

## Related formats

None known.

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | signature, 5 letters and a zero |
| 0x14 | width |
| 0x18 | height |
| 0x20 | where the pixels are |
| 0x24 | where the mask is |
| 0x28 | not 0 = there is a mask |
| 0x2C | number of runs in the mask |

The bytes at 0x06 to 0x13 and 0x1C to 0x1F aren't known.

- `PKT10`: 256 colours of blue, green, red, then one byte per pixel.
- `PKT20`: blue, green, red for each pixel.
- Mask: pairs of a count and a value. 255 is solid. In `PKT99` the runs start 8 bytes after the place given in the header.

The top row comes first, without padding.

## Open questions and notes

- GARbro's source also names the ending `.dm`, but doesn't use it.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImagePKT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/DigitalMonkey/ImagePKT.cs)
