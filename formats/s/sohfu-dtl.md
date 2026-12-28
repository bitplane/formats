---
id: sohfu-dtl
name: "Sohfu DTL picture"
also_known_as: ["DTL_", "DTLC", "DTLA", "LS8"]
kinds: ["raster"]
extensions: ["ls8", "ls8b"]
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

# Sohfu DTL picture

A plain picture from games of the Japanese maker that GARbro calls Sohfu. Two of its three kinds have a list of runs for each row in front of the pixels.

## How to recognise it

The file starts with `DTL_`, `DTLC` or `DTLA`.

## Versions and variants

| First bytes | Bits per pixel | List of runs |
|---|---|---|
| `DTL_` | 4, 8, 24 or 32 | no |
| `DTLC`, `DTLA` | 24 or 32 | yes |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three; it passes over the list of runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDTL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sohfu/ImageDTL.cs)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched by title for the name, without a result. GARbro names no game for this format.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `DTL_`, `DTLC` or `DTLA` |
| 0x04 | 4 | not known |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 | bits per pixel |
| 0x14 | 4 | bytes per row |
| 0x18 | | `DTL_`: the pixels. Others: the list of runs, then the pixels |

The list of runs has for each row a 4-byte number n and then n pairs of 4-byte numbers: an x position and a number of pixels.

The pixels are blue, green, red and, with 32 bits, alpha, with the top row first. Pictures with 4 and 8 bits are grey.

## Open questions and notes

- GARbro doesn't use the runs. They may mark the parts of a row that aren't clear, but the source doesn't say so.
- The difference between `DTLC` and `DTLA` isn't known.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageDTL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sohfu/ImageDTL.cs)
