---
id: ibg-picture
name: "IBG picture (Invitation au voyage)"
also_known_as: ["IBG"]
kinds: ["raster"]
extensions: ["ibg"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# IBG picture (Invitation au voyage)

Pictures on the CD-ROM "Invitation au voyage", made for an exhibition in Naples in 1993. The file is a Windows bitmap with 256 colours whose pixels are packed in a way of their own. The program on the disc opened them with a library named `ibg.dll`.

## How to recognise it

The file starts with the letters `IB` where a Windows bitmap has `BM`. The rest of the header is that of a normal bitmap.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| IBGconvert | turns IBG files into PNG (Python). Some of its recent commits are marked as written with an AI helper; the reader itself was first written in 2020 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IBGconvert, `README.md`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/README.md): where the files come from and how they are packed
- [IBGconvert, `ibg.py`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/ibg.py): the reader
- [IBGconvert, `ibg_dll_claude.py`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/ai/ibg_dll_claude.py): what the functions of `ibg.dll` do. It is in a folder named `ai` and is AI-written by its name, so treat it as a weak source

## Samples

- The repository of [IBGconvert](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/README.md) has one test file, `flagita0.ibg`.

## Original software

Not found. archive.org was searched on 28 December 2026 for "Invitation au voyage"; the CD-ROM is not there.

## Related formats

- [BMP](../b/bmp.md): the format it is made from

## Technical specification

Numbers are little-endian. The header is that of a [Windows bitmap](../b/bmp.md) with the 40-byte info header.

| Offset | Size | Meaning |
|---:|---:|---|
| 0 | 2 | `IB` |
| 10 | 4 | place of the pixels, 0x436 |
| 18 | 4 | width |
| 22 | 4 | height |
| 0x36 | 1,024 | 256 colours: blue, green, red and an unused byte |
| 0x436 | … | packed pixels |

**Packing.** A list of codes:

- 0 is the end
- 1 to 127: that many bytes follow
- 128 to 255: the next byte is repeated (code − 128) times

Nothing is added to the counts. Runs may go on over the end of a row. The bottom row comes first, as in a Windows bitmap.

## Open questions and notes

- According to the README the reader opens 950 of the 959 files on the disc. The others don't open in the original program either.
- `ibg.py` takes the rows as width bytes and doesn't fill them up. The `ai` version fills each row up to a multiple of 4 bytes, as Windows bitmaps do. Both agree when the width is a multiple of 4.
- The date on the page is empty: the year of the exhibition is known, but not whether the format is older.

## Sources

- Date: no source
- [IBGconvert, `README.md`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/README.md)
- [IBGconvert, `ibg.py`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/ibg.py)
- [IBGconvert, `ibg_dll_claude.py`](https://github.com/tonigi/IBGconvert/blob/93b4600c99ddb21f6ae80110247a40360ccf54d7/ai/ibg_dll_claude.py)
