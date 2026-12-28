---
id: ursa-thread-palette
name: "Ursa thread palette (THREADS)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["threads"]
mime_types: []
platforms: ["Macintosh", "Windows"]
developers: ["Ursa Software"]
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
needs: ["date", "samples"]
---

# Ursa thread palette (THREADS)

A list of embroidery threads for WinStitch and MacStitch, the cross stitch programs of Ursa Software. It is a text file with one thread on a line.

## How to recognise it

A text file whose lines have a quoted brand and number, a quoted name and a number for the colour, with commas between them.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0) | reads, since version 0.7.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/ursa/palette.rs)

One search found no description by Ursa Software.

## Samples

None recorded yet.

## Original software

- [MacStitch](https://archive.org/details/tucows_204746_MacStitch), Ursa Software, Macintosh, from the Tucows collection (1,576,449 bytes). Its files were not looked through

## Related formats

- [`.chart`](../u/ursa-chart-motif.md): the patterns of WinStitch and MacStitch
- [Pattern Maker thread palette](../p/pattern-maker-palette.md) and [XSPro thread palette](../x/xspro-thread-palette.md): the same kind of list for other programs

## Technical specification

The text is in UTF-8. A line has three fields:

`"DMC    310","Black",789516`

- The brand and the number of the thread, with spaces between them. The number is what comes after the last space.
- The name.
- The colour as a decimal number. Embroiderly takes it as red × 65536 + green × 256 + blue.

A line whose first field is `STOP` is not a thread.

## Open questions and notes

- The colour in Embroiderly's test is a grey, with all three parts the same, so the test doesn't prove the order of red and blue.

## Sources

- Date: no source
- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/ursa/palette.rs)
