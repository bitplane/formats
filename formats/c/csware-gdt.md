---
id: csware-gdt
name: "CsWare GDT"
also_known_as: ["AGS engine GDT", "DA1"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gdt", "da1"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["agsEngineGDTImage"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# CsWare GDT

Pictures from older Japanese computer games made by CsWare, as named by GARbro, which calls the game engine "AGS". This does not appear to be Adventure Game Studio, a different engine with the same initials.

## How to recognise it

The first four bytes are `DA1` and a zero (`44 41 31 00`). The extensions are `.gdt` and `.da1`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GARbro | decodes the picture: header DA1, four planes, with or without a palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `CsWare/ImageGDT.cs`](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/CsWare/ImageGDT.cs), the source this layout comes from

## Samples

- [dexvert samples: agsEngineGDTImage](https://sembiance.com/fileFormatSamples/image/agsEngineGDTImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From GARbro's source. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `DA1`, 0 |
| 8 | 1 | left position, in units of 8 pixels |
| 9 | 1 | width, in units of 8 pixels |
| 10 | 2 | top position |
| 12 | 2 | height |
| 15 | 1 | flags: 80 (hexadecimal) means there is a palette; if 40 is not set, the packing works on two columns at a time |

The palette is next, if there is one: 24 bytes for 16 colours, each with 4 bits of blue, red and green, highest bits first. Four 2-byte lengths follow, then four packed bit planes one after the other, which together give 16 colours. The first plane is the lowest bit. Without a palette GARbro shows shades of grey.

A plane is stored in columns 8 pixels wide: all bytes of the left column from top to bottom, then the next column. The highest bit is the left pixel. Bytes that the packed data skips are 0. "The same place" below means the same position in another plane, and planes are counted from 0.

### One column at a time

All numbers are hexadecimal. Where a count is in the lower bits and is 0, the next byte is the count.

| Code | Meaning |
| --- | --- |
| 00–1F, 20–3F | lower 5 bits: count of bytes 00, or of bytes FF |
| 40–5F, 60–7F, 80–9F | lower 5 bits: count of bytes from the same place in plane 0, 1 or 2 |
| A0–AF, B0–BF, C0–CF, D0–DF | lower 4 bits: count of bytes copied from 16, 8, 4 or 2 rows above |
| E0–EF | the same, from two columns to the left |
| F0–F8 | lower 4 bits: count of plain bytes that follow |
| F9 | next byte: rows to skip |
| FA | count, then the byte to repeat |
| FB | next byte: count in the lower 7 bits; inverted bytes from the same place in plane 0, or in plane 1 if the highest bit is set |
| FC | next byte n below 80: n inverted bytes from plane 2. Otherwise n − 80 pairs of rows; one more byte gives them: its lower half written twice, then its upper half written twice |
| FD | next byte n below 80: n times the two bytes that follow. Otherwise see below |
| FE | next byte: if the highest 2 bits are 0, that many times the four bytes that follow. If they are 1, 2 or 3, the lower 6 bits count bytes that are the AND of planes 0 and 1, 0 and 2, or 1 and 2 |
| FF | end of the column |

FD with n of 80 or more: the lower 6 bits count groups of four rows. One byte gives the first two rows as in FC. If bit 40 of n is set, another byte gives the other two in the same way. If not, they are the first two with the two halves of each group of 4 bits swapped.

### Two columns at a time

If the left position is an odd number of columns, the first column is packed alone, as above. After that, or at once if it is even, the data goes on at an even place in the file. From here each step has two bytes, a number n and a code, and fills the same rows of two columns. If one column is left at the end, it is packed alone.

| Code | Meaning |
| --- | --- |
| 00 | nothing |
| 01–7F | the code counts pairs of rows: the upper half of n written twice, then the lower half |
| 80–BF | lower 6 bits: count of groups of four rows. Rows 3 and 4 are the upper and the lower half of n, each written twice; rows 1 and 2 are the same with the two halves of each group of 4 bits swapped |
| C0–CF | n rows with the lower half of the code written twice |
| D0, D1 | n rows, or n + 100, of plain bytes, one for the left and one for the right column |
| D2 | skip n rows |
| D3–D8 | copy n rows from 10, C, 8, 4, 2 or 1 rows above |
| D9–E1 | copy n rows from two columns to the left, and 8, 4, 2, 1 rows above, the same row, or 1, 2, 4, 8 rows below |
| E2–EA | the same from four columns to the left |
| EB–F1 | the same from six columns to the left: 4, 2, 1 above, the same row, 1, 2, 4 below |
| F2 | copy n rows from eight columns to the left |
| F3–F5, F6–F8 | n rows from the same place in plane 0, 1 or 2, plain or inverted |
| F9, FA, FB | n rows: the AND of planes 0 and 1, 0 and 2, or 1 and 2 |
| FC | n rows with the byte that follows |
| FD | n below 80: n times the two bytes that follow, one for each row. Otherwise n − 80 pairs of rows from four bytes, see below |
| FE | n below 80: groups of four rows from two bytes: upper and lower half of the first, upper and lower half of the second, each written twice. Otherwise eight bytes a to h: the left column gets g, e, c, a and the right one h, f, d, b. The lower 6 bits of n are the count |
| FF | end of the two columns |

Two places in GARbro's code look like slips. After D0 and D1 it doesn't move on, so all the bytes land on the same row. In FD with four bytes a, b, c, d the left column gets c and a, but the right one gets a and d mixed into one byte and then 0; by the pattern of FE it should be d and b.

## Open questions and notes

- GARbro calls the game engine "AGS". The date is not known.

## Sources

- Date: no source
- <https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/CsWare/ImageGDT.cs>
- [GARbro: `CsWare/ImageGDT.cs`](https://github.com/morkt/GARbro/blob/b09ee4570ccb1daf6ac56710ee8934dc0b8baeb0/ArcFormats/CsWare/ImageGDT.cs)
