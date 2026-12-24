---
id: mac-os-x-panic-image
name: "Mac OS X panic screen image (kraw)"
also_known_as: ["kraw", "Kernel raw image"]
kinds: ["raster"]
extensions: ["kraw"]
mime_types: []
platforms: ["macOS"]
developers: ["Apple"]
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
needs: ["date"]
---

# Mac OS X panic screen image (kraw)

The picture that Mac OS X shows when the kernel stops: "You need to restart your computer". The kernel has one built in, and a user can load another. The picture has up to 256 colours and a simple run-length packing. Apple's own tool makes it from an uncompressed QuickTime image.

## How to recognise it

The tag `RNMp` at byte 8, as a 32-bit number: `52 4E 4D 70` on a PowerPC Mac, `70 4D 4E 52` on an Intel Mac.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Loadable file (`.kraw`) | Header of 20 bytes, packed pixels, palette | [qtif2kraw.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/qtif2kraw.c) |
| Built into the kernel | The same packed pixels and palette as a table in C source, made by the tool `genimage` | [genimage.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/genimage.c) |

## What opens it

| Program | What it does |
|---|---|
| [Mac OS X kernel](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_dialog.c) | loads and shows it; seen in the sources of kernel versions 792 to 2050 |
| [qtif2kraw](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/qtif2kraw.c) | Apple's tool; it converts a QTIF picture to this format and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [qtif2kraw.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/qtif2kraw.c): the header, the packing and the sum, in Apple's tool.
- [panic_dialog.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_dialog.c): how the kernel checks and draws the picture.
- [README of panic_ui](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/README): how to make and load a picture.
- [Mac OS X panic screens](http://web.archive.org/web/2010id_/http://osxbook.com/book/bonus/chapter5/panic/): an article by Amit Singh on making and loading them (archived copy).

## Samples

- The [article](http://web.archive.org/web/2010id_/http://osxbook.com/book/bonus/chapter5/panic/) offers two finished pictures.

## Original software

- The [source of the kernel](https://github.com/apple-oss-distributions/xnu/tree/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui), with the tools.

## Related formats

- [QTIF](../q/qtif.md), the format from which the tool converts.

## Technical specification

The numbers are in the order of the computer that made the file: high byte first on PowerPC, low byte first on Intel.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | Sum over the packed pixels |
| 4 | 4 | Size of the data: packed pixels and 768 bytes of palette |
| 8 | 4 | Tag, `RNMp` |
| 12 | 2 | Width |
| 14 | 2 | Height |
| 16 | 1 | Bytes per pixel, 1 |
| 17 | 1 | Lines at the bottom kept for text, at least 20 |
| 18 | 1 | Colour number for that text |
| 19 | 1 | Colour number for its background |
| 20 | | Packed pixels |
| | 768 | Palette: 256 times red, green, blue |

**Packing.** Pixels are colour numbers of one byte, rows from the top. Runs can go on from one row to the next. Each piece begins with a control byte c:

- *c below 128:* c bytes follow and are copied.
- *c from 128:* a repeat. Bits 5 and 6, plus 1, give the number of bytes in the pattern, 1 to 4. The low 4 bits are the low bits of the count. If bit 4 is set, the count goes on in the next byte: 7 more bits, above those already read. Its highest bit says that yet another byte follows. The pattern comes after the count. The count is the real number of repeats, with nothing added.

**Sum.** Start with 0. For each packed byte, add it, then shift the sum left by one bit if it is odd.

The kernel takes no picture that is larger than 128 KB.

## Open questions and notes

- When the tool makes the file, it looks up white and a dark grey (`222222`) in the palette for the text, unless other colours are asked for.
- The article says that the tool has to be changed for Intel Macs because of the byte order.
- The folder with these tools was found in the kernel sources of versions 792 to 2422, but not in version 517.

## Sources

- Date: no source
- [qtif2kraw.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/qtif2kraw.c)
- [panic_dialog.c](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_dialog.c)
- [README of panic_ui](https://github.com/apple-oss-distributions/xnu/blob/e13b1fa57645afc8a7b2e7d868fe9845c6b08c40/osfmk/console/panic_ui/README)
- [Mac OS X panic screens](http://web.archive.org/web/2010id_/http://osxbook.com/book/bonus/chapter5/panic/)
