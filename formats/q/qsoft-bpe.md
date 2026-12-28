---
id: qsoft-bpe
name: "Qsoft BPE picture"
also_known_as: ["BPE"]
kinds: ["raster"]
extensions: ["bpe"]
mime_types: []
platforms: ["Windows"]
developers: ["Qsoft"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Qsoft BPE picture

A BMP file packed with byte pair encoding, from Windows visual novels of Qsoft.

## How to recognise it

There is no signature. GARbro goes by the ending `.bpe` and checks that the unpacked data start with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBPE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/QSoft/ImageBPE.cs): the whole format

## Samples

None recorded yet.

## Original software

No game was found. The Internet Archive was searched by maker, and a web search was made. No site of the maker was found.

## Related formats

- [Clio EXP bitmap](../c/clio-exp.md): has the same packing after another header

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | unpacked length, low byte first |
| 0x04 | | blocks |

The unpacked data are a whole [BMP](../b/bmp.md) file.

**Block.** Each block has a table with 256 entries, then a length, then the packed bytes. At the start of each block every byte stands for itself. The table is read like this, with the place t = 0:

1. Read a byte c. If it is above 127, add c − 127 to t and set c to 0.
2. If t is 256, the table is finished.
3. Read c + 1 entries. For each, read one byte. If it is the same as t, the byte t stands for itself. Otherwise read a second byte: t stands for these two. Add 1 to t.
4. If t is 256, the table is finished. Otherwise go back to step 1.

The length has 2 bytes, the high byte first. Then that many packed bytes follow. A byte that stands for itself is written. Any other is replaced by its two bytes, the first one first, and these are looked up again in the same way.

The blocks go on until the unpacked length is reached.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBPE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/QSoft/ImageBPE.cs)
