---
id: pattern-maker-palette
name: "Pattern Maker thread palette"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["master", "user"]
mime_types: []
platforms: ["Windows"]
developers: ["HobbyWare"]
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

# Pattern Maker thread palette

A list of embroidery threads for the cross stitch program Pattern Maker: brand, number, name and colour of each. A thread in the list can also be a blend of up to four others, or a bead.

## How to recognise it

A `.master` file starts with the bytes `31 54 76 98`. The first four bytes of a `.user` file aren't described.

## Versions and variants

| Ending | What it holds |
|---|---|
| `.master` | palettes that come with the program |
| `.user` | palettes made by the user |

The program also has two files without an ending, `Color_Brand_List` and `Fabric_Colors`. Both are described below.

## What opens it

| Program | What it does |
|---|---|
| [Embroiderly](https://github.com/embroidery-space/embroiderly) (GPL-3.0) | reads both, since version 0.7.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsp-specs: `palette.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/palette.hexpat) (MIT), a pattern for the hex editor ImHex
- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/palette.rs) and [`xsd.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/xsd.rs)

Both are by the same people.

## Samples

None recorded yet.

## Original software

Trial versions from the maker's site, Windows, archive copies. Which of them have such lists is not known:

- [Version 4, all editions](http://web.archive.org/web/20021015051801/http://hobbyware.com:80/downloads/pmv4_all.exe), 2002
- [Version 3.53](http://web.archive.org/web/20011230052055/http://hobbyware.com:80/downloads/PM353.exe), 2001
- Version 3.05, 1998: [Windows 95](http://web.archive.org/web/19980508151151/http://hobbyware.com:80/downloads/pm305_95.exe) and [Windows 3.1](http://web.archive.org/web/19980508151343/http://hobbyware.com:80/downloads/pm305_31.exe)
- [Update of the list of DMC threads](http://web.archive.org/web/20190615024412/http://hobbyware.com:80/downloads/pm_2017_dmc_floss_update.exe), 2017

## Related formats

- [Pattern Maker pattern](../p/pattern-maker-xsd.md): the charts of the same program. They hold their threads in the same records.
- [XSPro thread palette](../x/xspro-thread-palette.md) and [Ursa thread palette](../u/ursa-thread-palette.md): the same kind of list for other programs

## Technical specification

Numbers have their low byte first. Colours are red, green, blue, one byte each. Texts have a fixed size and end with a zero byte.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature in a `.master` file |
| 4 | 2 | number of threads |
| 6 or 8 | 123 each | threads: from 6 in a `.user` file, from 8 in a `.master` file |

| Offset in a thread | Size | Meaning |
|---|---|---|
| 0 | 2 | not described |
| 2 | 1 | number of the brand |
| 3 | 11 | number of the thread, as text |
| 14 | 41 | name |
| 55 | 3 | colour |
| 58 | 1 | 1 if the thread is marked as not available |
| 59 | 2 | number of threads in the blend: 0, or 2 to 4 |
| 61 | 48 | four places of 12 bytes for the blend: brand, and the number as text |
| 109 | 4 | how many strands of each of the four |
| 113 | 4 | 1 for a bead |
| 117 | 2 and 2 | length and diameter of the bead, in tenths of a millimetre |
| 121 | 2 | not described |

Embroiderly reads the texts as UTF-8, and as Windows-1251 if that fails. Its source has [a list of the brand numbers](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/resources/thread_brands.txt): 0 is DMC and 1 is Anchor.

`Color_Brand_List` has a 2-byte count at 0 and records of 574 bytes from 4: maker (260 bytes), group (260), brand (40), short name (12) and the 2-byte brand number.

`Fabric_Colors` has a 2-byte count at 4 and records of 28 bytes from 7: 4 bytes that aren't described, a name of 21 bytes and a colour.

## Open questions and notes

None recorded yet.

## Sources

- Maker, platform: the maker's files, listed below
- Date: no source
- [xsp-specs: `palette.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/palette.hexpat)
- [xsp-specs: `Color_Brand_List.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/Color_Brand_List.hexpat) and [`Fabric_Colors.hexpat`](https://github.com/embroidery-space/xsp-specs/blob/8b347879a81b5c5f82661bc8db9165c6ba1640c3/pmaker/patterns/Fabric_Colors.hexpat)
- [Embroiderly: `palette.rs`](https://github.com/embroidery-space/embroiderly/blob/b001b7c9b388c0c28fe2e9a67764649017a011bb/crates/embroiderly-parsers/src/pmaker/palette.rs)
