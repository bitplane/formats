---
id: catsystem-hg3
name: "CatSystem2 HG-3"
also_known_as: ["HG3", "HGX"]
kinds: ["raster"]
extensions: ["hg3"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2005"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# CatSystem2 HG-3

Pictures of the Japanese visual novel engine CatSystem2. A file holds one or more pictures, each made of named blocks. The pixels are packed with zlib, or they are a JPEG or WebP file. Pictures often are a part of a larger canvas, such as a face that is laid over a figure.

## How to recognise it

Starts with `HG-3`. The first block has the name `stdinfo`, at offset 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the pictures |
| [TriggersTools.CatSystem2](https://github.com/trigger-segfault/TriggersTools.CatSystem2) | turns the pictures of a file into PNG |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the pictures into PNG |
| [msg-tool](https://github.com/lifegpc/msg-tool) | reads and writes the format |
| [hgx2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exkifint.html) | asmodean's tool, with source; turns the pictures into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TriggersTools, `Hg3Image.Structs.cs`](https://github.com/trigger-segfault/TriggersTools.CatSystem2/blob/47fdcb605c16a5d93a97cb2894684326f21885c8/src/TriggersTools.CatSystem2.Shared/Extract/Structs/Hg3Image.Structs.cs): the blocks and their fields, with names
- [GARbro, `ImageHG3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CatSystem/ImageHG3.cs): the blocks and the unpacking
- [arc_unpacker, `hg3_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cat_system/hg3_image_archive_decoder.cc): a second reader
- [msg-tool, `hg3.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/cat_system/image/hg3.rs): a reader and writer
- [exkifint by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exkifint.html): a page with a list of games and their release dates, the oldest from 2005

## Samples

The two versions of the engine in [CatSystem2 3.01 and 4.01](https://archive.org/details/catsystem2) hold many `.hg3` pictures in the folder `system/image`, by their lists, for example `ba01L_000a.hg3`. None of them was opened for this page.

## Original software

- [CatSystem2 3.01 and 4.01](https://archive.org/details/catsystem2) (Windows, 2016): the engine itself, in two ZIP files. None of them was opened for this page.

## Related formats

- [CatSystem2 HG-2](../c/catsystem-hg2.md): the older form
- [CatSystem2 for Unity ATX](../c/catsystem-atx.md): from the engine's version for Unity

## Technical specification

Numbers are little-endian, 4 bytes each.

### Structure

| Offset | Meaning |
|---|---|
| 0 | `HG-3` |
| 4 | 12, the size of this header |
| 8 | version; 300 hex |
| 12 | first picture |

A picture starts with the distance to the next one (0 for the last) and its number. Then come its blocks:

| Offset in the block | Meaning |
|---|---|
| 0 | name, 8 bytes, filled with zeroes |
| 8 | distance from the start of this block to the next, 0 for the last |
| 12 | length of the data |
| 16 | data |

### Blocks

| Name | Data |
|---|---|
| `stdinfo` | size and place, see below |
| `img0000` and on | packed pixels |
| `img_jpg` | a JPEG file with the colours |
| `img_al` | the mask for it: packed size, unpacked size, then zlib data with one byte a pixel |
| `img_wbp` | a WebP file |
| `imgmode`, `cptype` | one number each |
| `ats` and four digits | a marked part: place across and down, width, height and a colour. Its number is in the name |

`stdinfo` has ten numbers: width, height, bits a pixel (24 or 32), place from the left, place from the top, width and height of the canvas, whether the picture is transparent, the middle of the figure and its base line.

### Pixels

`img` and four digits starts with a number of unknown meaning and the height of this part. Then come four sizes: data packed and unpacked, control bits packed and unpacked. The two zlib streams follow in this order.

**Joining the streams.** The control bits are read from the lowest bit. The first one says whether the output starts with a copy (1) or with zeroes (0). The numbers after it say, by turns, how many bytes are copied from the data and how many zeroes are written. The very first number is the length of the whole output. Each number is an Elias gamma code: count the 0 bits up to the next 1; as many bits follow it, below a leading 1.

**From bits to bytes.** The output has four equal parts. The first holds the upper two bits of every byte of the picture, the last the lowest two. One byte of a part serves four bytes in a row, with its lowest pair of bits for the first of them. From each byte v that comes out, the difference is v / 2, with all bits turned round if v was odd.

**Differences.** In the first row each pixel is added to the one on its left. In all other rows it is added to the pixel in the row before. The bottom row comes first. Pixels are blue, green, red and, with 32 bits, alpha. Rows aren't filled up in GARbro, msg-tool, arc_unpacker and hgx2bmp; TriggersTools takes them as filled up to a multiple of 4 bytes, which makes a difference only with 24 bits.

## Open questions and notes

- GARbro takes the size of the canvas from the last two numbers of `stdinfo`. The four other readers agree on the order given here.
- What `imgmode` and `cptype` stand for isn't clear. GARbro swaps red and blue of a JPEG when the block `imgmode` is there and the file comes from an archive of an Android version; msg-tool swaps them whenever the block is there.

## Sources

- [TriggersTools, `Hg3Image.Structs.cs`](https://github.com/trigger-segfault/TriggersTools.CatSystem2/blob/47fdcb605c16a5d93a97cb2894684326f21885c8/src/TriggersTools.CatSystem2.Shared/Extract/Structs/Hg3Image.Structs.cs)
- [GARbro, `ImageHG3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CatSystem/ImageHG3.cs)
- [arc_unpacker, `hg3_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cat_system/hg3_image_archive_decoder.cc)
- [msg-tool, `hg3.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/cat_system/image/hg3.rs)
- [exkifint by asmodean](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exkifint.html)
