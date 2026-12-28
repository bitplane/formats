---
id: izumi-mai2
name: "Izumi MAI2 picture"
also_known_as: ["MAI2", "MAI/IZUMI"]
kinds: ["raster"]
extensions: ["mai"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Izumi"]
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

# Izumi MAI2 picture

A picture with up to 16 colours in four bit planes, for the PC-98. The packing knows many short patterns of the kind used to mix colours, and it can copy from planes that are already done.

## How to recognise it

The file starts with `MAI2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMAI2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Izumi/ImageMAI2.cs): header, palette and packing

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games by Izumi for the PC-98.

## Related formats

- [Izumi MAI03 picture](../i/izumi-mai3.md): a later format by the same maker
- [MAI pictures (CM, AM and MSK)](../m/mai-picture.md): another format with this ending

## Technical specification

Numbers have 2 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | `MAI2` |
| 0x04 | place on the screen: the remainder after division by 80 is x in units of 8 pixels, the quotient is y |
| 0x06 | width ÷ 8 |
| 0x08 | height |
| 0x0A | flags, 1 byte: bit 7 = there is a palette, bits 0 to 3 = plane 0 to 3 is stored |
| 0x0B | not known, 1 byte |
| 0x0C, 0x0E, 0x10, 0x12 | packed length of the planes 0 to 3 |
| 0x14 | palette, if there is one, then the planes |

The palette has 24 bytes: 16 colours of red, green and blue with 4 bits each, read from the highest bit on. Without a palette GARbro shows 16 greys.

Each plane is packed for itself. A plane that isn't stored is all 0. A plane is written in columns that are one byte (8 pixels) wide, from left to right, each from top to bottom. Each column is packed on its own: a run never goes on in the next one. The copies to the left count in columns of this plane. The highest bit is the left pixel. Plane 0 gives the lowest bit of the colour.

**Control bytes.** "Count" is the number of bytes written. If the bits for the count are all 0, the count stands in the next byte.

| Byte (hex) | Count | What is written |
|---|---|---|
| 00–1F | low 5 bits | 00 |
| 20–3F | low 5 bits | FF |
| 40–5F, 60–7F, 80–8F | low 5 bits | the same place in plane 0, 1 or 2 |
| 90–9F, A0–AF, B0–BF, C0–CF | low 4 bits | copy from 16, 8, 4 or 2 rows up |
| D0–DF, E0–EF | low 4 bits | copy from 2 columns or 1 column to the left |
| F0–F8 | low 4 bits | plain bytes that follow |
| F9 | next byte, also if it is 0 | nothing: these bytes stay 0 |
| FA | next byte, also if it is 0 | the byte after that, repeated |
| FB to FF | | see below |

After FB to FF, a second byte n chooses:

| Bytes | Count | What is written |
|---|---|---|
| FB, n below 80 | low 7 bits | plane 0, inverted |
| FB, n from 80 | low 7 bits | plane 1, inverted |
| FC, n below 80 | low 7 bits | plane 2, inverted |
| FC, n from 80 | low 7 bits, counts pairs | a byte AB follows; it gives AA, BB, repeated |
| FD, n below 80 | low 7 bits, counts pairs | two bytes follow and are repeated |
| FD, n 80–BF | low 6 bits, counts groups of 4 | a byte AB follows; it gives AA, BB and the same two turned right by 2 bits |
| FD, n C0–FF | low 6 bits, counts groups of 4 | two bytes AB, CD follow; they give AA, BB, CC, DD |
| FE, n 00–3F | low 6 bits, counts groups of 4 | four bytes follow and are repeated |
| FE, n 40–7F, 80–BF, C0–FF | low 6 bits | planes 0 AND 1, 0 AND 2, 1 AND 2 |
| FF, n 00–3F, 40–7F | low 6 bits | planes 0 OR 1, 0 XOR 1 |
| FF, n 80–9F, A0–BF, C0–DF, E0–FF | low 5 bits | planes 0 OR 2, 1 OR 2, 0 XOR 2, 1 XOR 2 |

The top row comes first.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageMAI2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Izumi/ImageMAI2.cs)
