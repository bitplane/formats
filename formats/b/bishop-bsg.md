---
id: bishop-bsg
name: "Bishop BSG"
also_known_as: ["BSS-Graphics", "BSS-Composition"]
kinds: ["raster"]
extensions: ["bsg"]
mime_types: []
platforms: ["Windows"]
developers: ["Bishop"]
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
needs: ["date", "samples", "documentation"]
---

# Bishop BSG

The picture format of visual novels by Bishop, with 8, 24 or 32 bits a pixel. A second kind of file with the same ending holds several of these pictures as layers.

## How to recognise it

Starts with the text `BSS-Graphics` or `BSS-Composition` and a zero byte.

## Versions and variants

| Signature | Content |
|---|---|
| `BSS-Graphics` | one picture |
| `BSS-Composition` | one or more complete `BSS-Graphics` files, one after the other |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture, and the first layer of a composition |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns pictures and all layers into PNG; doesn't read the LZ packing |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the picture into a BMP; doesn't read the LZ packing |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | an engine rebuild that shows the pictures; its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bishop/ImageBSG.cs): all colours and all three packings
- [arc_unpacker, `bsg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/bishop/bsg_image_decoder.cc): the same without LZ
- [Crass, `BSS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BSS/BSS.cpp): more names for the fields
- [CrySirror, notes on Bishop](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/docs/native-api/bishop.md): how often each kind occurs in the files of one game, and checks of the layout against them. The reader itself follows GARbro. The project has files for AI tools (`CLAUDE.md`, `AGENTS.md`).
- [miscbss by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/miscbss.html): tools for compositions, with a game from June 2007

## Samples

None recorded yet.

## Original software

- [Shinshoku, download version](https://archive.org/details/shinshyoku_dl_20231112), Bishop, September 2023, for Windows, a visual novel for adults. Its pictures are inside `.bsa` archives

It was not opened for this page.

## Related formats

- [Bishop GSA](bishop-gsa.md): the other picture format of the maker

## Technical specification

Little-endian. The header takes 64 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | signature |
| 0x11 | 1 | number of pictures, 1 (Crass) |
| 0x12 | 4 | unpacked size |
| 0x16 | 2 | width |
| 0x18 | 2 | height |
| 0x20 | 2 | left edge |
| 0x22 | 2 | top edge |
| 0x28 | 4 | a second width and height, 2 bytes each (Crass) |
| 0x30 | 1 | colours |
| 0x31 | 1 | packing |
| 0x32 | 4 | place of the data |
| 0x36 | 4 | size of the data |
| 0x3A | 4 | place of the palette; 0 if there is none |

| Colours | Pixels |
|---|---|
| 0 | 32 bits: blue, green, red, transparency |
| 1 | 24 bits: blue, green, red |
| 2 | 8 bits: 256 colours of blue, green, red and an unused byte; without a palette the values are shades of grey |

The bottom row comes first.

| Packing | Meaning |
|---|---|
| 0 | plain |
| 1 | runs |
| 2 | LZ |

Packed data hold one channel after the other, in the order given above.

**Runs:** each channel starts with its packed size (4 bytes). Then comes a signed byte n. If n is 0 or more, n + 1 plain bytes follow. If n is below 0, the next byte is repeated 1 - n times.

**LZ:** each channel starts with a marker byte and a size (4 bytes) that counts these five bytes too. Any byte that isn't the marker is plain. The marker twice is one plain byte with the value of the marker. Else the marker is followed by a distance (1 byte), from which 1 is taken if it is larger than the marker, and by a length (1 byte): a copy of so many bytes from the channel itself. Distance 1 is the byte just before. At the end each byte is added to the one before it in the channel.

**`BSS-Composition`:** a header of 32 bytes, with the number of pictures at 0x11, the unpacked size at 0x12, the width at 0x16 and the height at 0x18. Then the pictures follow, each a complete file with its own header, whose places count from its own start.

## Open questions and notes

- The readers disagree on plain pictures with 32 bits: GARbro takes whole pixels, arc_unpacker one channel after the other. The notes of CrySirror decided it on a file from a game: whole pixels.
- The meaning of the remaining header fields isn't known. asmodean's `fixbssg` sets a byte at 0x2D to 1 and calls it the number of frames.

## Sources

- Date limit: the archived page of miscbss
- [GARbro, `ImageBSG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Bishop/ImageBSG.cs)
- [arc_unpacker, `bsg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/bishop/bsg_image_decoder.cc)
- [Crass, `BSS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/BSS/BSS.cpp)
- [CrySirror, notes on Bishop](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/docs/native-api/bishop.md)
- [miscbss by asmodean, archived page](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/miscbss.html)
