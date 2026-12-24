---
id: embroiderly-project
name: "Embroiderly project (EMBPROJ, EMBPAL)"
also_known_as: ["EMBPROJ", "EMBPAL"]
kinds: ["vector"]
extensions: ["embproj", "embpal"]
mime_types: []
platforms: ["Windows", "Linux", "Web"]
developers: ["Embroidery Space"]
first_released: ""
date_basis: "first release of the program in October 2024 is a limit; no date for the format"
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

# Embroiderly project (EMBPROJ, EMBPAL)

The working file of Embroiderly, a free program for making cross stitch charts. It is a ZIP file that holds the chart as JSON, how it is shown, a picture to draw from, and a template for a printed PDF. `.embpal` is a list of threads for the same program. The makers don't mean the project for passing charts between programs.

## How to recognise it

A ZIP file with a member `pattern.json`. Files from before version 0.8.0 have `pattern.oxs` instead.

## Versions and variants

| Version of the program | Date | What changed | Source |
|---|---|---|---|
| 0.6.0 | 12 September 2025 | the reference picture is kept in the project | [releases](https://github.com/embroidery-space/embroiderly/releases) |
| 0.8.0 | 2 July 2026 | the chart moves from OXS, an XML text, to `pattern.json`. This version doesn't open older projects | [release notes](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/docs/en/resources/changelog/v0.8.0.md) |

| Ending | Holds |
|---|---|
| `.embproj` | a project |
| `.embpal` | a list of threads. In 0.7.0 these files ended in `.json` |

## What opens it

| Program | What it does |
|---|---|
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0; Windows, Linux, web) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embroiderly: pattern formats](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/docs/en/reference/pattern-formats.md)
- [Source: `embproj.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/embproj.rs)
- [Source of the chart's parts](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-pattern/src/pattern.rs)

## Samples

- [Three `.embpal` lists](https://github.com/embroidery-space/embroiderly/tree/b001b7c9b388c0c28fe2e9a67764649017a011bb/app/public/palettes) that come with the program

## Original software

- [Embroiderly releases](https://github.com/embroidery-space/embroiderly/releases)

## Related formats

- [Open Cross Stitch (OXS)](../o/open-cross-stitch.md): the open exchange format for cross stitch, which older projects hold
- [Pattern Maker thread palette](../p/pattern-maker-palette.md), [Ursa thread palette](../u/ursa-thread-palette.md) and [XSPro thread palette](../x/xspro-thread-palette.md): lists of threads the program can take in

## Technical specification

| Member of the ZIP | Holds |
|---|---|
| `pattern.json` | the chart. The only one a file must have |
| `display_settings.json` | grid, rulers, symbols, and stitches shown as solid squares or as drawn |
| `reference_image.` and an ending | the picture to draw from, in its own format |
| `reference_image_settings.json` | its place, size, turn and opacity |
| `pdf_export/template.typ` | a template for the program Typst |
| `pdf_export/files/`, `pdf_export/fonts/` | files the template needs |

`pattern.json` has these parts:

| Name | Holds |
|---|---|
| `info` | title, author, copyright, description |
| `fabric` | width and height in stitches, `count` (stitches to the inch), kind, name, colour |
| `palette` | list of threads: brand, number, name, colour as `RRGGBB`, `blends` and `symbol` |
| `layers` | list of layers. The first one is on top |

A symbol is a Unicode character, as a number, and a font. A blend lists the brand and number of each thread in it.

A layer has a name, marks for what is shown, and four lists of stitches. `palindex` is the place of the thread in the palette, from 0. Positions are in squares of the chart, and may be halves.

| List | Fields | Kinds |
|---|---|---|
| `fullstitches` | x, y | `Full`, `Petite` |
| `partstitches` | x, y, direction (`Forward` or `Backward`) | `Half`, `Quarter` |
| `linestitches` | two x and two y | `Back`, `Straight` |
| `nodestitches` | x, y, `rotated` | `FrenchKnot`, `Bead` |

An `.embpal` file is a JSON list of threads with brand, number, name, colour and, if there are any, `blends`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/embroidery-space/embroiderly/releases> (version 0.1.0 of 9 October 2024 is the first release)
- [Embroiderly: pattern formats](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/docs/en/reference/pattern-formats.md)
- [Embroiderly 0.8.0: release notes](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/docs/en/resources/changelog/v0.8.0.md)
- [Source: `embproj.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/embproj.rs), [`palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-pattern/src/palette.rs) and [`layers.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-pattern/src/layers.rs)
