---
id: vip-embroidery
name: "VIP embroidery"
also_known_as: ["Husqvarna / Pfaff embroidery stitch file"]
kinds: ["vector"]
extensions: ["vip"]
mime_types: []
platforms: []
developers: ["Husqvarna Viking", "Pfaff"]
first_released: ">=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "VIP"
  pronom: ["fmt/2001"]
  wikidata: ["Q105853137"]
  loc: []
  dexvert: ["husqvarnaVikingEmbroideryFormat"]
opened_by: "library"
status: researched
needs: ["samples"]
---

# VIP embroidery

Designs for the embroidery machines of Husqvarna Viking and Pfaff. The format came after [HUS](../h/husqvarna-hus-embroidery.md), when the two brands had been joined, and [VP3](../v/vp3-embroidery.md) replaced it.

## How to recognise it

Begins with `5D FC 90 01` or `5B AF 90 01`. PRONOM also allows `FF` as the second byte.

## Versions and variants

Two beginnings are known; what the difference means was not found.

## What opens it

| Program | What it does |
|---|---|
| [libembroidery](https://github.com/Embroidermodder/libembroidery/blob/main/format-vip.c) (C library) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tyler Thorsted: embroidery formats](https://preservation.tylerthorsted.com/2023/12/01/embroidery-formats/)
- [libembroidery: format-vip.c](https://github.com/Embroidermodder/libembroidery/blob/main/format-vip.c), the layout as source code

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [HUS](../h/husqvarna-hus-embroidery.md): the format before it
- [VP3](../v/vp3-embroidery.md) and [VP4](../v/vp4-embroidery.md): the formats after it

## Technical specification

From libembroidery's source. The low byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 4 | number of stitches |
| 8 | 4 | number of colours |
| 12 | 4 × 2 | how far the design goes: +x, +y, −x, −y |
| 20 | 4 | position of the kinds of stitch |
| 24 | 4 | position of the x moves |
| 28 | 4 | position of the y moves |
| 32 | 8 | a text |
| 40 | 2 | not known |
| 42 | 4 | length of the colours |
| 46 | 4 for each colour | red, green, blue and one more byte, scrambled |

To read a colour byte, combine it (exclusive or) with a fixed table in the source, and then with the scrambled byte before it.

The kinds, the x moves and the y moves are three lists with one byte for each stitch, packed in the same way as in [HUS](../h/husqvarna-hus-embroidery.md). A move is in tenths of a millimetre, from −127 to 127. The kinds are `80` stitch, `81` cut, `84` stop for a new colour and `90` end.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Tyler Thorsted: embroidery formats](https://preservation.tylerthorsted.com/2023/12/01/embroidery-formats/) (used after the brands joined, 1998)
- [PRONOM fmt/2001](https://pronom.nationalarchives.gov.uk/fmt/2001)
- <https://fileformats.archiveteam.org/wiki/VIP>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Husqvarna Viking/Pfaff Home Embroidery Format`
- <https://github.com/Embroidermodder/libembroidery/blob/main/format-vip.c>
