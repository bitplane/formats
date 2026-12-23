---
id: dotlottie
name: "dotLottie"
also_known_as: []
kinds: ["vector"]
extensions: ["lottie"]
mime_types: ["application/zip+dotlottie"]
platforms: []
developers: ["LottieFiles"]
first_released: "2020"
date_basis: "sourced"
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

# dotLottie

dotLottie packs one or more [Lottie](../l/lottie.md) animations and what they need, such as pictures, fonts and themes, into one compressed file.

## How to recognise it

Extension `.lottie`, media type `application/zip+dotlottie`. A ZIP file with `manifest.json` at its top level.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1.0 | animations and pictures | [specification 1.0](https://dotlottie.io/spec/1.0/) |
| 2.0 | adds themes and state machines | [specification 2.0](https://dotlottie.io/spec/2.0/) |

## What opens it

| Program | What it does |
|---|---|
| dotlottie-rs | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dotLottie 2.0 specification](https://dotlottie.io/spec/2.0/)
- [dotLottie 1.0 specification](https://dotlottie.io/spec/1.0/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Lottie](../l/lottie.md): the animations inside

## Technical specification

A ZIP file with Deflate compression. `manifest.json` gives the version and lists the contents. In version 2, `a/` holds the animations as Lottie JSON, `i/` pictures, `t/` themes, `s/` state machines and `f/` fonts; only `a/` is required.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Lottie_(file_format)>
- <https://github.com/LottieFiles/dotlottie-rs>
- [dotLottie specification](https://dotlottie.io/spec/2.0/)
