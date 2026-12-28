---
id: tmr-hiro-grd
name: "Tmr-Hiro GRD picture"
also_known_as: []
kinds: ["raster"]
extensions: ["grd"]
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

# Tmr-Hiro GRD picture

A picture with separately packed colour planes, for the visual novel engine that GARbro calls Tmr-Hiro.

## How to recognise it

There is no signature. The first byte is 1 or 2 and the second is 0x01, 0xA1 or 0xA2.

## Versions and variants

| Second byte | Packing |
|---|---|
| 0x01 | runs |
| 0xA1 | Huffman codes, then runs |
| 0xA2 | Huffman codes, then copies |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tmr-Hiro/ImageGRD.cs)

## Samples

None recorded yet.

## Original software

Not found. Two of the games that GARbro names with the engine, Dennou Shinpan Kisaragi Sanjikan and Paimega, were looked for in the titles of archive.org.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | 1 or 2 |
| 0x01 | 1 | packing |
| 0x02 | 2 | width of the screen |
| 0x04 | 2 | height of the screen |
| 0x06 | 2 | bits per pixel: 24 or 32 |
| 0x08 | 2 | left |
| 0x0A | 2 | right |
| 0x0C | 2 | top |
| 0x0E | 2 | bottom |
| 0x10 | 4 | length of the alpha plane |
| 0x14 | 4 | length of the red plane |
| 0x18 | 4 | length of the green plane |
| 0x1C | 4 | length of the blue plane |
| 0x20 | | planes, in this order |

The width is right less left, and the height is the difference of top and bottom. The alpha plane is used with 32 bits only. Each plane is packed by itself and starts with the bottom row. The y position counts from the bottom of the screen.

**Runs.** A byte above 0x7F writes the next byte (c − 0x80) times. Any other byte is followed by that many plain bytes.

**Huffman codes.** The part starts with the length after unpacking, the packed length and 256 frequencies, all of 4 bytes. The tree is made from all 256 values, also those with frequency 0. The two smallest nodes are joined again and again; of equal ones the older goes first. The first of the two gets bit 0. Bits are read from the lowest.

**Copies.** The byte at 8 of the unpacked block is a marker, and data start at 12. A byte that isn't the marker is plain. The marker twice is one plain marker. Otherwise the marker is followed by a distance and a count. A distance above the marker is reduced by 1, and 1 then means the byte just before.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tmr-Hiro/ImageGRD.cs)
