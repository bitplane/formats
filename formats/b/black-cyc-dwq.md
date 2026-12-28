---
id: black-cyc-dwq
name: "Black Cyc DWQ"
also_known_as: []
kinds: ["raster"]
extensions: ["dwq"]
mime_types: []
platforms: ["Windows"]
developers: ["Black Cyc"]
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
needs: ["date", "samples", "documentation"]
---

# Black Cyc DWQ

A wrapper of 64 bytes, most of it readable text, around a BMP, JPEG or PNG picture, used by visual novels from Black Cyc. A mask for transparency can follow the picture.

## How to recognise it

The text `PACKTYPE=` stands at offset 48. The file starts with the name of the kind, for example `JPEG`, `PNG`, `BMP`, `PACKBMP` or `BMP+MASK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | an engine rebuild with a reader for the format; its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDWQ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackCyc/ImageDWQ.cs)
- [CrySirror, `dwq.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-formats-blackcyc/src/dwq.rs): says that it takes its facts from GARbro

## Samples

None recorded yet.

## Original software

- [MinDeaD BlooD, complete edition](https://archive.org/details/mindeadbloodcompleteeditiondisc1), Black Cyc, first sold in 2004, for Windows, a visual novel for adults
- [Gun-Katana, extra disc](https://archive.org/details/gungaku), Black Cyc, August 2007, for Windows, with a game of its own

None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md), [JPEG](../j/jpeg.md) and [PNG](../p/png.md): what is inside

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name of the kind, filled up with spaces |
| 32 | 4 | size of the picture; used when a mask follows |
| 36 | 4 | width |
| 40 | 4 | height |
| 48 | 16 | `PACKTYPE=` with a number, then an `A` if there is transparency, then spaces |
| 64 | | the picture, then the mask |

Numbers are little-endian. Another form of the header starts with the text `IF PACKTYPE==0 ` and has `BMP ` at 44. It is used for the kinds 0 and 1, and the size of the picture has to be read from the bitmap inside.

| Number | Content |
|---|---|
| 0 | BMP |
| 1 | packed BMP |
| 2 | BMP and mask |
| 3 | packed BMP and mask |
| 5 | JPEG |
| 7 | JPEG and mask |
| 8 | PNG |

**BMP (0 and 2):** the header and the palette are as usual, but the top row comes first, and with 24 or 32 bits red and blue have changed places.

**Packed BMP (1 and 3):** header and palette are as usual. In the pixels a zero byte is followed by a count: that many zeroes. All other bytes are plain. The rows aren't filled up. Then each row is combined by exclusive or with the row before.

**Mask:** a packed BMP with 8 bits and the same size. The strength of a pixel is the mean of red, green and blue of its palette colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageDWQ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BlackCyc/ImageDWQ.cs)
- [CrySirror, `dwq.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-formats-blackcyc/src/dwq.rs)
