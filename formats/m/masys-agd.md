---
id: masys-agd
name: "Masys Enhanced Game Unit pictures (AGd and ALPd)"
also_known_as: ["AG", "ALP"]
kinds: ["raster"]
extensions: ["ag", "alp"]
mime_types: []
platforms: ["Windows"]
developers: ["Masys"]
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

# Masys Enhanced Game Unit pictures (AGd and ALPd)

The pictures of the Masys Enhanced Game Unit, an engine for Japanese visual novels. AGd holds a colour picture, with or without alpha; ALPd holds only an alpha channel.

## How to recognise it

- AGd: starts with `AGd` and a byte 0.
- ALPd: starts with `ALPd`.

## Versions and variants

| Start | Contents |
|---|---|
| `AGd` | 24-bit colours, alpha if wanted |
| `ALPd` | alpha channel |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Masys/ImageAG.cs) and [`ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Masys/ImageALP.cs)

## Samples

None recorded yet.

## Original software

No game is linked: archive.org was searched for the maker and its games. For Drill Shoujo Spiral Nami, one of the games with this engine, it has scans of the box only. The maker's site was not found.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

AGd:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `AGd` and 0 |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 48 | start and length (4 bytes each) of six parts |
| 0x3C | 3 | first colour: blue, green, red |

| Part | Contents | Order |
|---|---|---|
| 1 | bits: is there a plain byte? | lowest bit first |
| 2 | bits: is the step down? | lowest bit first |
| 3 | bits: is the value the same? | lowest bit first |
| 4 | steps, four bits each | low half first |
| 5 | plain bytes | |
| 6 | alpha | |

For every pixel blue, green and red are read one after the other. Each value starts from the same colour of the pixel before; at the start of a row this is the first pixel of the row above, and for the very first pixel the colour at 0x3C.

1. Take a bit from part 1. If it is 1, the value is the next byte of part 5.
2. Otherwise take a bit from part 3. If it is 1, the value stays the same.
3. Otherwise take a step from part 4 and add 1 to it. Take a bit from part 2: 1 means that the step is subtracted, 0 that it is added.

If part 6 has the length 0, there is no alpha. Otherwise it is a run code: a byte below 0x80 is one value; a byte from 0x80 on gives the value in its low seven bits, and the two bytes after it say how many times it stands. 0 is transparent and 64 is opaque. The top row comes first.

ALPd:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ALPd` |
| 0x04 | 1 | 0 |
| 0x05 | 4 | width |
| 0x09 | 4 | height |
| 0x0D | 4 | not known |
| 0x11 | 4 | length after unpacking |
| 0x15 | | alpha values in the same run code |

## Open questions and notes

- **One reader:** A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageAG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Masys/ImageAG.cs)
- [`ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Masys/ImageALP.cs)
