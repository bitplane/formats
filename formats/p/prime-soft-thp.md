---
id: prime-soft-thp
name: "Prime Soft THP picture"
also_known_as: ["THP"]
kinds: ["raster"]
extensions: ["thp"]
mime_types: []
platforms: ["Windows"]
developers: ["Prime Soft"]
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

# Prime Soft THP picture

A picture with 256 colours in simple runs, from Windows visual novels of Prime Soft.

## How to recognise it

There is no signature. GARbro goes by the ending `.thp`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, but see the open questions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTHP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PrimeSoft/ImageTHP.cs): header, palette and runs

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave no game of Prime Soft, and the web archive's list for primesoft.co.jp is empty.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width, low byte first |
| 0x02 | 2 | probably the height |
| 0x04 | 768 | 256 colours: blue, green, red |
| 0x304 | | packed pixels |

Read a byte. If the byte after it is different, it is one pixel. If the byte after it is the same, a third byte n follows, and the colour stands for n + 1 pixels in all.

The bottom row comes first.

## Open questions and notes

- GARbro reads the height from offset 0 as well, the same place as the width. This looks like a slip. It would show only square pictures correctly. The height at offset 2 is our guess from the free place in the header.
- The source doesn't show if rows are filled up when the width isn't a multiple of 4.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageTHP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/PrimeSoft/ImageTHP.cs)
