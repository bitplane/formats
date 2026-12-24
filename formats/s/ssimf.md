---
id: ssimf
name: "SSIMF"
also_known_as: ["ScreenShot IMage Format"]
kinds: ["raster"]
extensions: ["ssimf"]
mime_types: ["image/vnd.imgformats.ssimf"]
platforms: []
developers: ["imgformats"]
first_released: "2026"
date_basis: "sourced; the year of the registration"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# SSIMF

A format for screenshots that keeps every pixel, made by imgformats. The maker calls it experimental and says that it may still change.

## How to recognise it

Begins with `53 53 49 4D 46` (`SSIMF`) and a byte with the version, 1 or 2. An early test version began with `SSF1`. The extension is `.ssimf`.

## Versions and variants

Version 1 has one block of data. Version 2 adds a colour profile, notes, and the choice to cut the picture into strips that are packed separately. The pixels are packed in the same way in both.

## What opens it

| Program | What it does |
|---|---|
| [ssimf](https://github.com/ahmadathania/ssimf-imgformats) (open source, C and JavaScript) | the maker's own code; reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README with the layout](https://github.com/ahmadathania/ssimf-imgformats) and [ssimf.c](https://github.com/ahmadathania/ssimf-imgformats/blob/4e28fdfaebe3db9de9a103a0729e9069cf24bf46/ssimf.c), which is the reference

## Samples

None found yet.

## Original software

- [ssimf](https://github.com/ahmadathania/ssimf-imgformats), MIT licence, with a viewer for Windows

## Related formats

None known.

## Technical specification

Numbers have the high byte first. After `SSIMF` and the version come width (32 bits), height (32 bits) and a byte of flags, where bit 0 means that there is an alpha channel. In version 1 the packed picture follows at once. In version 2 there are blocks, each with a 4-letter name, a 32-bit length and the data:

| Block | Contents |
|---|---|
| `ICCP` | colour profile |
| `META` | notes as pairs of texts |
| `STRP` | required: rows in a strip, then the packed size of each strip |
| `DATA` | required, last: the strips |

For each pixel the packer asks four questions in turn: does a copy of earlier pixels start here, is it the same as a neighbour, is it one of the last 32 new colours, and if not, which colour is it. The neighbours are tried in the order left, above, above right, above left. The answers go through a range coder. Its chances depend on the pixels around and are learned on the way. These rules are only in the source, `ssimf.c`, and too long to give here.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.iana.org/assignments/media-types/image/vnd.imgformats.ssimf> (registered on 4 November 2026)
- <https://github.com/ahmadathania/ssimf-imgformats/blob/4e28fdfaebe3db9de9a103a0729e9069cf24bf46/ssimf.c>
