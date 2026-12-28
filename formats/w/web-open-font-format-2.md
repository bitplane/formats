---
id: web-open-font-format-2
name: "Web Open Font Format 2 (WOFF2)"
also_known_as: ["WOFF2", "WOFF 2.0"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["woff2"]
mime_types: []
platforms: ["any"]
developers: ["W3C"]
first_released: "<=2018"
date_basis: "sourced limit: the first version of the standard is dated 1 March 2018"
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

# Web Open Font Format 2 (WOFF2)

The usual font format of web pages. All tables of a TrueType or OpenType font are packed together in one stream. The outlines are first put in another order, so that they pack better.

## How to recognise it

`wOF2`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Web browsers | show text with fonts that a page names |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [W3C: WOFF File Format 2.0](https://www.w3.org/TR/WOFF2/), the standard

## Samples

From the tests for web browsers:

- [`available-002.woff2`](https://github.com/web-platform-tests/wpt/blob/5967c3ce7f835c31e52b70f2e44d758095873353/css/WOFF2/support/available-002.woff2) (1,868 bytes)
- [`blocks-extraneous-data-004.woff2`](https://github.com/web-platform-tests/wpt/blob/5967c3ce7f835c31e52b70f2e44d758095873353/css/WOFF2/support/blocks-extraneous-data-004.woff2) (1,430 bytes)
- [`blocks-extraneous-data-001.woff2`](https://github.com/web-platform-tests/wpt/blob/5967c3ce7f835c31e52b70f2e44d758095873353/css/WOFF2/support/blocks-extraneous-data-001.woff2) (984 bytes, broken on purpose)

## Original software

- [google/woff2](https://github.com/google/woff2/tree/116d85cea28f27754acda0d0469ff8c0cc92e593), source: packs and unpacks the fonts

## Related formats

- [OpenType and TrueType font](../o/opentype-font.md): what is inside
- [Web Open Font Format (WOFF)](../w/web-open-font-format.md): the format before it
- [Embedded OpenType (EOT)](../e/embedded-opentype.md): its way to pack outlines is the model for this one

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `wOF2` |
| 4 | 4 | first four bytes of the unpacked font |
| 8 | 4 | size of the file |
| 12 | 2 | number of tables |
| 14 | 2 | 0 |
| 16 | 4 | size of the unpacked font, only a hint |
| 20 | 4 | size of the packed stream |
| 24 | 4 | version of the file, for information only |
| 28 | 12 | description of the font: offset, packed size, unpacked size |
| 40 | 8 | private data: offset, size |
| 48 | | list of tables |

**Numbers of changing length**

- *Base 128*: 7 bits per byte, highest part first. All bytes but the last have the top bit set. At most 5 bytes, and the first may not be 80 (hexadecimal).
- *Short*: one byte 0 to 252 is the number itself. 253: a 2-byte number follows. 254: the next byte plus 506. 255: the next byte plus 253.

**List of tables.** Each entry has a byte. Its low 6 bits choose the name from a fixed list of 63 (0 `cmap`, 1 `head`, 2 `hhea`, 3 `hmtx`, 4 `maxp`, 5 `name`, 6 `OS/2`, 7 `post`, 8 `cvt `, 9 `fpgm`, 10 `glyf`, 11 `loca`, and so on in the standard). With 63, the name follows. The top 2 bits say whether the table was changed before packing: 3 means unchanged for `glyf` and `loca`, 0 for all others. Then come the original length and, only for changed tables, the length after the change, both in base 128.

The list is in the order of the data, not sorted by name.

**Collections.** If the kind is `ttcf`, a second list follows: the version (4 bytes) and number of fonts (short). For each font there is the number of tables (short), its first four bytes (4), and for each table its place in the list, from 0 (short).

**Data.** One stream packed with Brotli has all tables one after the other, without gaps.

**Changed `glyf`.** It starts with 2 bytes 0, 2 bytes of options, the number of glyphs (2) and the size of entries for `loca` (2, 0 or 1). Seven sizes of 4 bytes follow, for seven streams that come after each other:

| Stream | Content |
|---|---|
| contours | number of contours per glyph, 2 bytes. 0 is an empty glyph, -1 one put together from others |
| points | number of points of each contour (short) |
| flags | one byte per point |
| glyphs | coordinates of the points of a glyph, then the length of its instructions (short) |
| parts | glyphs put together from others, as in the original |
| boxes | a bit per glyph, filled up to a multiple of 4 bytes, top bit first; then 4 numbers of 2 bytes for each set bit |
| instructions | the instructions of all glyphs |

If bit 0 of the options is set, an eighth stream has a bit per glyph for "contours may overlap". A glyph without a box in the stream gets the box around all its points. Glyphs put together from others always have one. Their instructions are only there if a part has bit 8 of its flags set; the length is then in the stream "glyphs".

The top bit of a flag is *clear* for a point on the line, the reverse of the original. The low 7 bits choose how x and y are stored, as difference to the point before, with the high bits first and x before y:

| Value | Bytes | Meaning |
|---|---|---|
| 0–9 | 1 | x is 0; y is the byte plus 256 × (value / 2) |
| 10–19 | 1 | y is 0; x is the byte plus 256 × ((value − 10) / 2) |
| 20–83 | 1 | 4 bits each. With n = value − 20, x gets 1 + 16 × (n / 16) added, and y 1 + 16 × ((n / 4) mod 4) |
| 84–119 | 2 | 8 bits each. With n = value − 84, x gets 1 + 256 × (n / 12) added, and y 1 + 256 × ((n / 4) mod 3) |
| 120–123 | 3 | 12 bits each |
| 124–127 | 4 | 16 bits each |

Divisions are rounded down. The sign: below 20, odd values are plus and even ones minus. From 20 on, bit 0 of the value set means that x is plus, and bit 1 that y is plus.

`loca` takes no room at all in the stream. It is made new from the lengths of the glyphs.

**Changed `hmtx`** (kind 1). A byte of flags, then all steps, then the left spaces of the glyphs that have a step, then those of the rest. Bit 0 set: the first list of left spaces is missing. Bit 1: the second. They are then the smallest x of each glyph.

## Open questions and notes

- An unpacked font need not be the same byte for byte, since outlines can be written in more than one way.

## Sources

- [W3C: WOFF File Format 2.0](https://www.w3.org/TR/WOFF2/)
- Date: <https://www.w3.org/TR/WOFF2/>
