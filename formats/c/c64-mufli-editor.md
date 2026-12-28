---
id: c64-mufli-editor
name: "C64 MUFLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["muf", "mup"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2006"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 MUFLI Editor

A picture from MUFLI Editor for the Commodore 64. It lays movable objects (sprites) over the whole picture and changes colours every second line, for many colours at full detail.

## How to recognise it

There is no signature. The extension is `.muf`, or `.mup` for packed files. A plain file has exactly 21,826 bytes.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MUF | not found | Plain | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| MUP | not found | Packed; read from the end to the start, with a mark in the third byte | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 21,826 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMuf` and `DecodeMup`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [NUFLI Editor](../c/c64-nufli-editor.md): a later format of this kind that covers the full width
- [MUIFLI Editor](../c/c64-muifli-editor.md): two such pictures shown in turn

## Technical specification

The file is a copy of the computer's memory from `$2100` on, and works like a [NUFLI picture](../c/c64-nufli-editor.md). The byte for the address *a* is at *a* − `$2100` + 2. This follows RECOIL's code.

The addresses of the pixels, of the colours of each row and of the sprite patterns are those of NUFLI. The differences:

- The 24 pixels at the left edge aren't used. RECOIL shows the other 296 × 200 pixels, columns 3 to 39.
- There are only the six wide sprites (numbers in the bytes `$3F9`–`$3FE` of each table). They cover columns 3 to 38.
- The six lists at `$2400`, `$2480`, `$2800`, `$2880`, `$2C00` and `$2C80` hold the colour of the sprite for each two rows: entry (*y* + 1) div 2, low half. RECOIL doesn't use the high half.
- A sprite can have more colours. Bits 1 to 6 of the byte at `$3300` + (*y* + 1) div 2 say this for the sprites 1 to 6 in these two rows. Where the bit is set, the sprite's pixels have two bits each and are four pixels of the picture wide: 1 is the colour at `$3FF1`, 2 the sprite's own colour, 3 the colour at `$3FF0`, and 0 leaves the colour of the table. The two colours at `$3FF0` and `$3FF1` are the same for the whole picture.

As in NUFLI, a sprite only shows where the bit of the picture is zero.

### Packed files

Byte 2 is the mark. The file is read from its last byte backwards, and the picture is filled from its last byte to its first. A byte that isn't the mark stands for itself. After the mark come, still going backwards, a count (0 means 256) and a value to repeat. RECOIL needs 21,760 bytes, the plain file up to `$75FF`; the last 64 bytes of a plain file aren't there.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=35737>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12338](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12338)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
