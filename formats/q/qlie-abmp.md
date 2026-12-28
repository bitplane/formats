---
id: qlie-abmp
name: "QLIE ABMP picture set"
also_known_as: ["ABMP6", "ABMP7", "abmp10", "abmp11", "abmp12"]
kinds: ["raster", "animation", "document, catalogue or container"]
extensions: ["b"]
mime_types: []
platforms: ["Windows"]
developers: ["ワームスエンタテイメント"]
first_released: "<=2007"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# QLIE ABMP picture set

A file with one or more pictures, and in later versions sounds, from the Japanese visual novel engine QLIE. The pictures inside are ordinary BMP, JPEG or PNG files or other QLIE pictures.

## How to recognise it

The first bytes are `ABMP6`, `ABMP7`, `abmp10`, `abmp11` or `abmp12`, then a zero byte.

## Versions and variants

| Signature | Contents |
|---|---|
| `ABMP6` | a data block and one picture |
| `ABMP7` | a data block and a row of pictures |
| `abmp10` to `abmp12` | named blocks with data, pictures and sounds |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture in an `ABMP6` file, and reads the others as archives |
| [msg-tool](https://github.com/lifegpc/msg-tool) | takes `abmp10` to `abmp12` files apart and builds them again |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageABMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageABMP.cs) and [`ArcABMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ArcABMP.cs)
- [msg-tool, `abmp10.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/qlie/image/abmp10.rs): its repository has a file with instructions for AI helpers (`AGENTS.md`)
- [Crass, `QLIE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/QLIE/QLIE.cpp): has the headers of `ABMP7` and `abmp10`; the code for them is switched off
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html): an archived page of March 2007 that names `abmp11` files and a tool of its own for them

## Samples

None recorded yet.

## Original software

QLIE is a set of tools for making games on Windows 98 SE to Vista. An [old copy of its site](https://web.archive.org/web/20080723213624/http://www.qlie.net/) of 2008, in Japanese, names the games made with it. Neither the tools nor an unchanged game was found. The Internet Archive was searched by the name of the engine and by the titles of several games.

## Related formats

- [QLIE DPNG picture](../q/qlie-dpng.md) and [QLIE ARGB picture](../q/qlie-argb.md): pictures that can be inside
- [PNG](../p/png.md), [JPEG](../j/jpeg.md) and [BMP](../b/bmp.md): pictures that can be inside

## Technical specification

Numbers have the low byte first.

**`ABMP6` and `ABMP7`**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | signature, filled up with zeroes |
| 0x08 | 4 | not known |
| 0x0C | 4 | length of the data block |
| 0x10 | | data block |

After the data block, each picture has its length (4 bytes) and then the file itself. `ABMP7` can have several; a length of 0 ends the row. What the data block says isn't known.

**`abmp10` to `abmp12`.** The signature is filled up to 16 bytes. Then there are blocks, each with a name of 16 bytes, filled up with zeroes:

| Name | Contents |
|---|---|
| `abdata` and two digits | length (4), data; not known what it says |
| `abimage10` | number of pictures (1), then a picture block for each |
| `absound10` | number of sounds (1), then a sound block for each |

Fields of a picture block, after its name of 16 bytes:

| Name | Fields |
|---|---|
| `abimgdat10` | name, kind |
| `abimgdat11` | name, second name, kind |
| `abimgdat13` | name, second name, kind, 12 unknown bytes |
| `abimgdat14` | name, second name, kind, 76 unknown bytes |
| `abimgdat15` | version (4), name in UTF-16, second name, kind, 29 unknown bytes in version 2 and 17 in others |

All end with the length of the file (4) and the file. A name is a length (2) and its characters; the length of the UTF-16 name counts characters, not bytes. Other names are in Shift JIS.

The kind is one byte. GARbro lists 0 for BMP, 1 for JPEG, 3 for PNG, 4 for `.m`, 5 for [ARGB](../q/qlie-argb.md), 6 for another `.b` file, 7 for Ogg video and 8 for `.mdl`.

Sound blocks are called `absnddat10`, `absnddat11` and `absnddat12`. The first two have the fields of the picture blocks with the same number, and the last has a version, a UTF-16 name, a second name and a kind.

A file inside can be packed once more. It then starts with `1PC` and the byte 0xFF, and has the packing of QLIE's archives.

## Open questions and notes

- What tells the engine how to put the pictures together, and when, must be in the data blocks. No reader explains them.

## Sources

- [GARbro, `ImageABMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageABMP.cs)
- [`ArcABMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ArcABMP.cs)
- [msg-tool, `abmp10.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/qlie/image/abmp10.rs)
- [Crass, `QLIE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/QLIE/QLIE.cpp)
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html)
