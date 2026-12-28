---
id: xspro-thread-palette
name: "XSPro thread palette (RNG)"
also_known_as: ["RNG"]
kinds: ["document, catalogue or container"]
extensions: ["rng"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DP Software"]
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

# XSPro thread palette (RNG)

A list of embroidery threads of one brand, with the number, name and colour of each. It belongs to XSPro (Cross Stitch Professional) Platinum by DP Software.

## How to recognise it

There is no signature. The file starts with the name of the brand, and its length should be 31 bytes and 32 more for each thread.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0) | reads, since version 0.7.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsp-specs: `palette.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/xspro/patterns/palette.hexpat) (MIT), a pattern for the hex editor ImHex
- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/xspro/palette.rs)

Both are by the same people.

## Samples

None recorded yet.

## Original software

- [XSPro demo](https://www.dpsoftware.com/xspro/xsplatdemo.exe), DP Software, April 2025, Windows (22,407,336 bytes). It shows all editions, but does not save
- [Downloads of the maker](https://www.dpsoftware.com/downloads/), also a demo for the Mac

## Related formats

- [Cross Stitch Professional pattern](../c/cross-stitch-professional.md): the patterns of the same program
- [Pattern Maker thread palette](../p/pattern-maker-palette.md) and [Ursa thread palette](../u/ursa-thread-palette.md): the same kind of list for other programs

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 29 | name of the brand, ended by a zero byte |
| 29 | 2 | number of threads, low byte first |
| 31 | 32 each | threads |

Each thread is a text of 29 bytes, ended by a zero byte, and a colour of 3 bytes: red, green, blue. The text has the number of the thread, a space and the name.

## Open questions and notes

- The length test above follows from the layout. Neither source says that nothing comes after the last thread.

## Sources

- Date: no source
- [xsp-specs: `palette.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/xspro/patterns/palette.hexpat)
- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/xspro/palette.rs)
- [DP Software: features](https://www.dpsoftware.com/xspro/features.html)
