---
id: apple-iigs-3200-colour
name: "Apple IIGS 3200-colour (3201 / SH3)"
also_known_as: ["Brooks format", "SH3"]
kinds: ["raster"]
extensions: ["3201", "sh3", "3200"]
mime_types: []
platforms: ["Apple IIGS"]
developers: ["John Brooks"]
first_released: "<=1990"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Apple IIGS 3200-colour (3201 / SH3)

Pictures for the Apple IIGS in which every line has its own 16 colours, 3,200 in all. The computer could show them only with a carefully timed program.

## How to recognise it

The plain kind has no signature and is 38,400 bytes long. The packed `.3201` kind starts `C1 D0 D0 00`, which is "APP" with the top bits set. The third kind is an Apple Preferred file with a `MULTIPAL` block.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Brooks format (`.sh3`, `.3200`) | not found | Not packed; named after its designer, John Brooks; file type `PIC`, extra type 0002 | [CiderPress II](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md) |
| `.3201` | not found | Rows packed with PackBytes | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| [Apple Preferred](../a/apple-preferred.md) | not found | The colours are in a `MULTIPAL` block | [CiderPress II](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md) |
| `NRL` | not found | Rare: starts `CE D2 CC 00`, laid out like `.3201`, with a run-length packing in half-bytes | as above |
| DreamGrafix | not found | The program's own packed and plain kinds; extra types 8005 and 8003 | as above |

## What opens it

| Program | What it does |
|---|---|
| CiderPress II (open source, C#) | reads the Brooks, `.3201`, Apple Preferred and DreamGrafix kinds |
| RECOIL | reads the Brooks, `.3201` and Apple Preferred kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md)

- [Apple II File Type Note $C1, extra type 0002](https://appleoldies.ca/graphics/shr/ft_c1.0002_3200_color.pdf): Matt Deatherage, Apple, September 1990: the plain kind, named "Brooks format" after its designer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Apple IIGS super hi-res screen dump](../a/apple-iigs-super-hi-res-screen-dump.md): the same screen with up to 256 colours
- [Apple Preferred](../a/apple-preferred.md): can hold this kind of picture too

## Technical specification

From CiderPress II's notes and RECOIL's source. The picture is always 320 × 200 pixels, two pixels to a byte.

**Brooks format:** 32,000 bytes of pixels, then 200 sets of 16 colours, 2 bytes each. In each set the last colour comes first.

**`.3201`:** the 4 signature bytes, the 200 sets of colours, and from offset 6,404 the pixels, each row packed on its own.

## Open questions and notes

None recorded yet.

## Sources

- Date (a limit): Apple file type note $C1, extra type 0002, September 1990
- [recoil: `recoil.fu` line 8836](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8836)
- [CiderPress II: Super hi-res notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/SuperHiRes-notes.md)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `Decode3201` and `DecodeSh3`
- [Apple II File Type Note $C1, extra type 0002](https://appleoldies.ca/graphics/shr/ft_c1.0002_3200_color.pdf)
