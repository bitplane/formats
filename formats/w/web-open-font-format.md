---
id: web-open-font-format
name: "Web Open Font Format (WOFF)"
also_known_as: ["WOFF", "WOFF 1.0"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["woff"]
mime_types: []
platforms: ["any"]
developers: ["W3C"]
first_released: "<=2012"
date_basis: "sourced limit: the standard is dated 13 December 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Web Open Font Format (WOFF)

A font for web pages: the tables of a TrueType or OpenType font, each packed by itself. Unpacked it is the same font again.

## How to recognise it

`wOFF`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Web browsers | show text with fonts that a page names |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [W3C: WOFF File Format 1.0](https://www.w3.org/TR/WOFF/), the standard

## Samples

- [`blocks-extraneous-data-001.woff`](https://github.com/w3c/woff/blob/c509acda9b5e4b976b1f07d268c47b67e1430047/woff1/tests/Format/Tests/xhtml1/blocks-extraneous-data-001.woff) (1,348 bytes), one of the W3C's [test files](https://github.com/w3c/woff/tree/c509acda9b5e4b976b1f07d268c47b67e1430047/woff1/tests/Format/Tests/xhtml1). Many of them are broken on purpose

## Original software

- [sfnt2woff and woff2sfnt](https://github.com/bramstein/sfnt2woff/tree/b4098d5dda521f369008f5c62a6e2388611c0725), source: pack a font as WOFF and unpack it

## Related formats

- [OpenType and TrueType font](../o/opentype-font.md): what is inside
- [Web Open Font Format 2 (WOFF2)](../w/web-open-font-format-2.md): the follower
- [Embedded OpenType (EOT)](../e/embedded-opentype.md): an older format for the same use

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `wOFF` |
| 4 | 4 | first four bytes of the unpacked font |
| 8 | 4 | size of the file |
| 12 | 2 | number of tables |
| 14 | 2 | 0 |
| 16 | 4 | size of the unpacked font |
| 20 | 4 | version of the file, for information only (2 + 2) |
| 24 | 12 | description of the font: offset, packed size, unpacked size |
| 36 | 8 | private data of the maker: offset, size |
| 44 | 20 each | list of tables, sorted by name |

An entry has the name, the offset from the start of the file, the packed size, the unpacked size and the checksum of the unpacked table, 4 bytes each.

A table is packed with zlib. If packing would not make it smaller, it is stored as it is, and both sizes are equal. Each table starts at a multiple of 4 bytes, and the gap has zeros. The sizes do not count the gap.

To get the font back, one writes the start of an [OpenType and TrueType font](../o/opentype-font.md) with a new list of tables, and the unpacked tables, each filled up to a multiple of 4 bytes. The three search numbers at its offset 6 are not stored and have to be worked out.

The description is an XML text, always packed with zlib. It and the private data are optional: offset and sizes are then 0.

## Open questions and notes

None recorded yet.

## Sources

- [W3C: WOFF File Format 1.0](https://www.w3.org/TR/WOFF/)
- Date: <https://www.w3.org/TR/WOFF/>
