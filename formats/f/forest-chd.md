---
id: forest-chd
name: "Forest CHD mask"
also_known_as: []
kinds: ["raster"]
extensions: ["chd"]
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

# Forest CHD mask

A grey picture, or mask, with clear parts left out. GARbro calls the engine Forest and says that its pictures came before those of [ShiinaRio](../s/shiinario-s25.md).

## How to recognise it

The file starts with `CHD` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first frame that isn't empty, as a grey picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCHD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageCHD.cs)

## Samples

None recorded yet.

## Original software

Not found. GARbro names no game, so there was no name to search for; a search of archive.org for the engine on 28 December 2026 gave nothing.

## Related formats

- [ShiinaRio S25 picture](../s/shiinario-s25.md): the later format, built in much the same way

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CHD`, 0 |
| 0x04 | 4 | number of frames |
| 0x08 | 4 | not known |
| 0x0C | 4 each | place of each frame in the file; 0 = empty |

A frame:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width |
| 0x04 | 4 | height |
| 0x08 | 4 | x position, signed |
| 0x0C | 4 | y position, signed |
| 0x10 | 4 each | place of each row, counted from the start of the file; the top row first |

A row is a list of pairs, until it is full:

1. One byte: the number of clear pixels to skip. 0xFF means that the number follows in 2 bytes.
2. One byte: the number of pixels that follow. 0 means that the number follows in 2 bytes.
3. The pixels, one byte each. Add 0x57 to each, and keep the lower 8 bits.

If the skipped pixels fill the row, no second number follows.

## Open questions and notes

- The reader doesn't move its place in the picture on when it skips clear pixels, only its count of the pixels left. Pixels after a gap then land too far left. This looks like a slip in the reader.
- Nothing in the source says why 0x57 is added, or whether the values are grey or alpha.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageCHD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageCHD.cs)
