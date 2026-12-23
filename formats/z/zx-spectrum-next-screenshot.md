---
id: zx-spectrum-next-screenshot
name: "ZX Spectrum Next screenshot"
also_known_as: ["SL2", "SLR", "SHR (Timex)"]
kinds: ["raster"]
extensions: ["sl2", "slr", "shr"]
mime_types: []
platforms: ["ZX Spectrum Next"]
developers: []
first_released: "2017"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# ZX Spectrum Next screenshot

Screens saved by the ZX Spectrum Next, a modern computer that follows the ZX Spectrum. There is one kind for each of its newer screen modes.

## How to recognise it

By the extension. The `.sl2` files have the 128-byte header of the +3 disk system in front, which begins with `PLUS3DOS`.

## Versions and variants

| Extension | Screen | Size |
|---|---|---|
| `.sl2` | Layer 2, 256 × 192 pixels, 256 colours | 128 bytes of header and 49,152 of pixels |
| `.slr` | low resolution, 128 × 96 pixels, 256 colours | not given |
| `.shr` | Timex high resolution, 512 × 192 pixels, one colour | not given |

## What opens it

| Program | What it does |
|---|---|
| ZX Spectrum Next | saves and shows them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpecNext wiki: file formats](https://wiki.specnext.dev/File_Formats)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [NXI](../n/nxi.md): the same screen as `.sl2` without the header, and often with a palette

## Technical specification

The pixels of a `.sl2` file are 8-bit colour numbers. No palette is stored.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ZX_Spectrum_Next> (first boards in December 2017)
- <https://wiki.specnext.dev/File_Formats>
- [World of Spectrum: +3 manual, part 27](https://worldofspectrum.org/ZXSpectrum128+3Manual/chapter8pt27.html), for the header
