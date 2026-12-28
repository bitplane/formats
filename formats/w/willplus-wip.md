---
id: willplus-wip
name: "WillPlus WIP picture"
also_known_as: ["WIPF", "WillPlus Image Pack"]
kinds: ["raster"]
extensions: ["wip", "wi0", "msk", "mos"]
mime_types: []
platforms: ["Windows"]
developers: ["Will"]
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
needs: ["date", "samples"]
---

# WillPlus WIP picture

A packed picture for the visual novel engine of the Japanese company Will. One file can hold several pictures with their own places on the screen.

## How to recognise it

The file starts with `WIPF`.

## Versions and variants

| Bits per pixel | Contents |
|---|---|
| 24 | planes of blue, green and red |
| 8 | pixels with a palette; also used for masks, with the ending `.msk` |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, and takes transparency from a `.msk` file of the same name |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the pictures into PNG |
| [msg-tool](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/will_plus/img/wip.rs) | turns the pictures into PNG; its repository has a file with instructions for AI helpers (`AGENTS.md`) |
| [galhako, `wip_tool.py`](https://github.com/kazemichi/galhako/blob/e060bdb7ed874d6dcb55909a8b6dc1efc78c2cda/AdvHD/wip/py/wip_tool.py) | unpacks and packs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [galhako, README on WIP](https://github.com/kazemichi/galhako/blob/e060bdb7ed874d6dcb55909a8b6dc1efc78c2cda/AdvHD/wip/README.md): a written description in Chinese with a table of the header and the packing. It says of itself that it is the tidied result of an analysis by AI
- [GARbro, `ImageWIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Will/ImageWIP.cs)
- [arc_unpacker, `wipf_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/will/wipf_image_archive_decoder.cc)
- [msg-tool, `wip.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/will_plus/img/wip.rs)

## Samples

None recorded yet.

## Original software

- [I/O Revision II](https://archive.org/details/i-o-revision-ii), Regista, 2006, Windows. GARbro lists I/O among the games of this engine. Not checked that it has this format.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file starts with `WIPF`, the number of pictures at 4 and the bits per pixel at 6, both with 2 bytes. From 8 on there are 24 bytes for each picture, six 4-byte numbers: width, height, x, y, one that isn't known (0) and the packed length.

The data of the pictures follow one after the other. With 8 bits each has a palette of 1,024 bytes: red, green, blue and an unused byte.

LZSS with a window of 4,096 bytes, filled with zeroes, with writing started at place 1. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the first is the upper 8 bits of the place in the window, the upper half of the second is the low 4 bits, and its lower half plus 2 is the length.

A 24-bit picture unpacks to three planes: blue, green, red. The top row comes first and rows aren't filled up. A mask is an 8-bit picture in a file of its own.

## Open questions and notes

- Palette: GARbro, msg-tool and galhako take red first. arc_unpacker takes blue first and reads the fourth byte as inverted alpha.
- Place of the palette: before the packed pixels in GARbro, arc_unpacker and galhako; behind them in msg-tool.
- galhako writes a copy from place 0 as a mark at the end of the data.

## Sources

- Date: no source
- [galhako, README on WIP](https://github.com/kazemichi/galhako/blob/e060bdb7ed874d6dcb55909a8b6dc1efc78c2cda/AdvHD/wip/README.md)
- [GARbro, `ImageWIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Will/ImageWIP.cs)
- [arc_unpacker, `wipf_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/will/wipf_image_archive_decoder.cc)
- [msg-tool, `wip.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/will_plus/img/wip.rs)
