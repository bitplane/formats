---
id: nuru-image
name: "nuru image"
also_known_as: ["NUI", "NUP", "nuru palette"]
kinds: ["text or character art"]
extensions: ["nui", "nup"]
mime_types: []
platforms: []
developers: ["domsson"]
first_released: "2020"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# nuru image

A drawing made of text characters in a grid, with colours, for showing in a terminal. A second kind of file holds a palette: a set of 256 colours or of 256 characters that the drawing can point into.

## How to recognise it

An image starts with `NURUIMG` and the byte `01`. A palette starts with `NURUPAL` and `01`. The extensions are `.nui` and `.nup`.

## Versions and variants

Only version 1 was found. The first draft, of December 2020, used little-endian numbers and had other fields from offset 15 on, under the same signature. Whether files were made that way is not known.

## What opens it

| Program | What it does |
|---|---|
| [nuru-web](https://github.com/domsson/nuru-web/) | edits them in the browser |
| [nuru-cat](https://github.com/domsson/nuru-cat/) | shows them in a terminal |
| [nuru-dot-net](https://github.com/SauceChord/nuru-dot-net) | library for .NET |
| [`nuru.h`](https://github.com/domsson/nuru/blob/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/src/nuru.h) | C code for loading them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nuru: README](https://github.com/domsson/nuru/blob/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/README.md): the author's full description of both files

## Samples

- [nuru: `nui`](https://github.com/domsson/nuru/tree/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/nui) and [`nup`](https://github.com/domsson/nuru/tree/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/nup): the project's own example images and palettes

## Original software

- [nuru-web](https://github.com/domsson/nuru-web/), the editor

## Related formats

- [XBIN](../x/xbin.md): also characters with colours, with its own font and palette inside. The author names it as a related project
- [ANSI art](../a/ansi-art.md)

## Technical specification

Numbers of two bytes are big-endian.

### Image

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `NURUIMG` |
| 7 | 1 | version, 1 |
| 8 | 1 | character mode |
| 9 | 1 | colour mode |
| 10 | 1 | extra data mode |
| 11 | 2 | number of columns |
| 13 | 2 | number of rows |
| 15 | 1 | character that means "no character", usually 32 (a space) |
| 16 | 1 | foreground colour that means "no colour", usually 15 |
| 17 | 1 | background colour that means "no colour", usually 0 |
| 18 | 7 | name of the character palette |
| 25 | 7 | name of the colour palette |
| 32 | | cells, row by row |

"No colour" lets the terminal's own colour show, so it also serves for transparency. Capitals make no difference in the palette names.

Each cell is a character, then its colours, then extra data. The modes say how long each part is. In each case the low 7 bits are the length in bytes, and the top bit means "look it up in the palette".

| Part | Mode | Meaning |
|---|---|---|
| Character | 0 | not stored, always a space |
| | 1 | one byte, the first 256 Unicode characters |
| | 2 | two bytes, a Unicode number up to `FFFF` |
| | 129 | one byte, a place in the character palette |
| Colour | 0 | not stored |
| | 1 | one byte: foreground in the high half, background in the low half, each one of the 16 ANSI colours |
| | 2 | two bytes: foreground, then background, each one of the 256 ANSI colours |
| | 130 | two bytes: foreground, then background, places in the colour palette |
| Extra data | 0, 1, 2 | that many bytes, for the program that uses the file |

Characters and colours may not both be left out.

### Palette

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `NURUPAL` |
| 7 | 1 | version, 1 |
| 8 | 1 | type, which is also the size of an entry |
| 9 | 1 | place of the "no character" entry |
| 10 | 1 | place of the "no colour" foreground |
| 11 | 1 | place of the "no colour" background |
| 12 | 4 | free |
| 16 | | 256 entries |

Type 1 entries are ANSI colour numbers, type 2 are Unicode characters and type 3 are red, green and blue. If image and palette name different "no colour" or "no character" entries, the image's count.

## Open questions and notes

None recorded yet.

## Sources

- Date: the project's [first commit](https://github.com/domsson/nuru/commit/7726d6290109c5aa18dd1ef887dc667c6c3bd0dd) is of 14 December 2020 and already describes the file
- [nuru: README](https://github.com/domsson/nuru/blob/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/README.md)
- [nuru: `nuru.h`](https://github.com/domsson/nuru/blob/0cb3d08971e8a76d02636c50eaf1a04f87f4ccf7/src/nuru.h)
