---
id: bishop-gsa
name: "Bishop GSA"
also_known_as: []
kinds: ["raster"]
extensions: ["gsa", "g01", "g02", "g03", "g04", "g05", "g06", "g07", "g08", "g09", "g10", "g11", "g12", "gs1", "gs2", "gs3", "gs4", "gs5", "gs6", "gs7", "gs8", "gs9"]
mime_types: []
platforms: ["Windows"]
developers: ["Bishop"]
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

# Bishop GSA

A lossless picture format of visual novels by Bishop, with 24 or 32 bits a pixel. The endings with numbers belong to small parts that are laid over the `.gsa` picture of the same name.

## How to recognise it

Starts with the bytes `8C 8E 42 4D`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture and lays parts over the main picture |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | an engine rebuild; its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGSA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bishop/ImageGSA.cs)
- [CrySirror, `image.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-bishop/src/image.rs): follows GARbro. Its notes say that no real file was at hand to check it.

## Samples

None recorded yet.

## Original software

- [Shinshoku, download version](https://archive.org/details/shinshyoku_dl_20231112), Bishop, September 2023, for Windows, a visual novel for adults. Its pictures are inside `.bsa` archives

Whether this late game still has `.gsa` pictures was not checked. No game was found that is known to hold them. In December 2026 archive.org was searched for the maker.

## Related formats

- [Bishop BSG](bishop-bsg.md): the other picture format of the maker

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `8C 8E 42 4D` |
| 0xC0 | 4 | type |
| 0xC4 | 4 | width |
| 0xC8 | 4 | height |
| 0xCC | 4 | left edge |
| 0xD0 | 4 | top edge |
| 0xD8 | | bits, read from the lowest |

Types 3 and 0x83 have 24 bits a pixel, all others 32. The planes follow one after the other: transparency (only with 32 bits), blue, green, red. If the type has the bit 0x80, the finished values are shifted left: blue by 3 bits, green and red by 2.

A plane is read in blocks of 2 x 2 pixels, in rows of blocks. Each block starts with a code of 3 bits. Then come four values for the upper left, upper right, lower left and lower right pixel.

| Code | Values |
|---|---|
| 0 | none: each pixel is the same as the one two places to the left |
| 1 | 1 bit, added to the pixel two places to the left |
| 2 | 2 bits less 1, added in the same way |
| 3 | 3 bits less 3, added in the same way |
| 4 | 4 bits less 7, added to the pixel two rows before |
| 5, 6, 7 | 6, 7 or 8 bits: the value itself |

Sums keep their low 8 bits. With an odd width or height the last block reaches over the edge. The bottom row comes first.

## Open questions and notes

- What stands between offsets 4 and 0xC0 isn't known.

## Sources

- Date: no source
- [GARbro, `ImageGSA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bishop/ImageGSA.cs)
- [CrySirror, `image.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-bishop/src/image.rs)
