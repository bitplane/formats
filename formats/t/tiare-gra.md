---
id: tiare-gra
name: "Tiare GRA"
also_known_as: []
kinds: ["raster"]
extensions: ["gra"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Tiare", "JAST"]
first_released: "<=1995"
date_basis: "sourced limit: GARbro lists games of June and September 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tiareGRA"]
opened_by: "open tool"
status: researched
needs: []
---

# Tiare GRA

A picture with 16 colours from Japanese games by Tiare and JAST, both of 1995.

## How to recognise it

No signature at the start. A text ends with `1A` in the first 48 bytes, and a zero byte ends the header text after that.

## Versions and variants

None recorded. A bit in the header says whether the file has a palette.

## What opens it

| Program | What it does |
|---|---|
| GARbro | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

[Just/Tiara graphic loader](https://www.vector.co.jp/soft/dos/art/se051823.html), a closed program for the PC-98 of 1997, shows GRA files and turns them into Pi. Its page says that some GRA files are not pictures or have another form.

## Documentation

- [GARbro: `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tiare/ImageGRA.cs)

## Samples

- [dexvert samples: tiareGRA](https://sembiance.com/fileFormatSamples/image/tiareGRA/)

## Original software

None recorded yet.

## Related formats

- [Pi (image format)](../p/pi-image-format.md): the same header and packing, with a signature

## Technical specification

The header is the same as in a [Pi](../p/pi-image-format.md) file, without the two letters `Pi` at the start. All numbers have the high byte first.

1. Text up to the byte 1A, which must come in the first 48 bytes.
2. Any bytes up to a 0.
3. A byte of flags: bit 7 set = there is no palette.
4. Two bytes that GARbro skips, then the depth, always 4, then four more bytes that it skips. In a Pi file these are the shape of a pixel, the depth and the name of the computer.
5. A 2-byte length, and that many bytes to skip.
6. Width and height, 2 bytes each.
7. If there is a palette: 16 colours of red, green, blue, one byte each.
8. The packed pixels.

The packing is that of [Pi](../p/pi-image-format.md) with 16 colours.

Without a palette GARbro uses fixed colours. The colours 0 to 7 are black, blue, red, purple, green, cyan, yellow and grey at the level 77 (hex). The colours 8 to 15 are the same at the level FF.

## Open questions and notes

- The header fits that of a Pi file, field by field. GARbro's source doesn't mention Pi.

## Sources

- Date: <https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tiare/ImageGRA.cs>
- [GARbro: `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Tiare/ImageGRA.cs)
- [Just/Tiara graphic loader at Vector](https://www.vector.co.jp/soft/dos/art/se051823.html)
