---
id: saiki-jpx
name: "Saiki JPX and BMX picture"
also_known_as: ["JPX", "BMX"]
kinds: ["raster"]
extensions: ["jpx", "bmx"]
mime_types: []
platforms: ["Windows"]
developers: ["Saiki"]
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

# Saiki JPX and BMX picture

A JPEG or BMP picture whose first 202 bytes are scrambled, from Windows visual novels of the maker Saiki.

## How to recognise it

A JPX file starts with the bytes `00 93`, a BMX file with `BD 59`.

## Versions and variants

| Ending | Picture inside |
|---|---|
| `.jpx` | [JPEG](../j/jpeg.md) |
| `.bmx` | [BMP](../b/bmp.md) |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageJPX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Saiki/ImageJPX.cs): the scramble

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org gave no game of Saiki, and the web archive's list for saiki.co.jp could not be read.

## Related formats

- [JPX](../j/jpx.md): JPEG 2000 files with the same ending. They have nothing to do with this one

## Technical specification

Only the first 202 bytes are changed. The rest is the plain picture.

- Byte 0: every bit is turned over.
- Byte 1: every bit is turned over, then the byte is rotated left by 1 bit.
- Bytes 2 to 201: rotated left by 1, 2, 3, 4, 5, 6, 1, 2 and so on bits.

A counter disturbs this order. It starts with the value of the restored byte 0 and goes down by 1 with each byte from byte 2 on. When it reaches 0, the next rotation is by 1 bit again. The new value of the counter depends on the rotation that would have come next. If it was by 4 bits or less, the counter gets the restored byte 1, otherwise the restored byte 0.

For a JPEG the counter starts with 255 and never reaches 0 in the scrambled part. For a BMP it starts with 66 and goes on with 77. The first reset changes nothing, because a rotation by 1 comes next anyway. The second one makes the order begin anew at byte 145.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageJPX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Saiki/ImageJPX.cs)
