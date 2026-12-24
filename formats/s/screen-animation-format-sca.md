---
id: screen-animation-format-sca
name: "Screen Animation Format (SCA)"
also_known_as: ["ZX Spectrum animation"]
kinds: ["animation"]
extensions: ["sca"]
mime_types: []
platforms: ["ZX Spectrum"]
developers: ["moroz1999"]
first_released: "2025"
date_basis: "sourced limit: the oldest version of the description is from April 2025"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Screen Animation Format (SCA)

A film made of screens of the ZX Spectrum. It keeps either whole screens, or only their colours over a pattern that stays the same.

## How to recognise it

`SCA` at the start

## Versions and variants

Kind 0 has whole screens, kind 1 only colours.

## What opens it

| Program | What it does |
|---|---|
| [SpectraLab](https://github.com/Bedazzle/SpectraLab) (JavaScript) | plays, changes and writes the files; turns GIF films into them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Screen Animation Format](https://github.com/moroz1999/sca/blob/22a03c60e9f7a285dc4e98deb8ed21408a725d22/README.md), by the maker: the full description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): a single screen, in the same order of bytes

## Technical specification

From the maker's description. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `SCA` |
| 3 | 1 | version |
| 4 | 2, 2 | width and height in pixels; not more than 192 high |
| 8 | 1 | colour of the border |
| 9 | 2 | number of pictures |
| 11 | 1 | kind of the data |
| 12 | 2 | where the data begins, from the start of the file |

The data begins with one byte for each picture: how long it stays, in 1/50 of a second.

**Kind 0.** Then each picture follows with 6912 bytes, as in the memory of the computer: 6144 bytes for the pixels and 768 for the colours. [The page about these screens](../s/scr-zx-spectrum.md) gives the order.

**Kind 1.** Then come 8 bytes: a pattern of 8×8 pixels that fills all 768 cells of the screen. The first byte is the top row. After that each picture has 768 bytes, one with the colours of each cell.

## Open questions and notes

SpectraLab can also read a kind 2 with parts of screens. The description doesn't have it.

## Sources

- [Screen Animation Format](https://github.com/moroz1999/sca/blob/22a03c60e9f7a285dc4e98deb8ed21408a725d22/README.md)
