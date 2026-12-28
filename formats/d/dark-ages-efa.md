---
id: dark-ages-efa
name: "Dark Ages EFA effect"
also_known_as: ["EFA"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["efa"]
mime_types: []
platforms: ["Windows"]
developers: ["Nexon"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Dark Ages EFA effect

Animated effects such as spells in the online game Dark Ages. The frames have 16 bits per pixel and may have a separate opacity. Each frame is packed with zlib.

## How to recognise it

There is no signature. The number of frames is at offset 4. The table of frames starts at 64, and the first zlib stream at 64 + 64 × frames.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads, writes and draws the files; some commits (7 of 187) are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `efa.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/efa.md): header, frames, and how the client places and turns them; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `EfaFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/EfaFile.cs): header and frames
- [dalib, `Graphics.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/Graphics.cs): the three kinds of opacity

## Samples

None recorded yet.

## Original software

- [Client 7.41](https://www.darkages.com/download/client.html) at the site of the game (Windows)
- [Clients 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups)

None of them was opened for this page.

## Related formats

- [EPF image (Nexus: The Kingdom of the Winds, Dark Ages)](../n/nexustk-epf.md): older effects are stored this way

## Technical specification

Numbers are stored with the low byte first. The header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | number of frames |
| 8 | 4 | time per frame in milliseconds; 0 leaves it to the game |
| 12 | 4 | how it is mixed with the background, see below |
| 16 | 4 | flags; bit 0: turn the effect with the direction |
| 20 | 44 | not known |

Each frame has 64 bytes in the table:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | not known |
| 4 | 4 | place of the packed data, counted from the end of the table |
| 8 | 4 | packed length |
| 12 | 4 | unpacked length |
| 16 | 4 | kind of the planes |
| 20 | 4 | place of the pixels in the unpacked data |
| 24 | 4 | bytes per row |
| 28 | 4 | kind of pixels |
| 32 | 4 | place of the opacity in the unpacked data; also the number of bytes of colour |
| 36 | 4 | bytes per row of the opacity |
| 40 | 4 | x and y of the point where the effect is anchored, 2 bytes each |
| 44 | 8 | left, top, right, bottom, 2 bytes each |
| 52 | 8 | left, top, right, bottom of the part that is shown |
| 60 | 4 | not known |

Each frame is one zlib stream. It holds the colours, 2 bytes per pixel as RGB565, top row first. The opacity follows if there is any.

| Mixing | Meaning |
|---|---|
| 1 | the colours are added to the background |
| 2 | the opacity is worked out from the colour itself |
| 3 | each pixel has its own opacity |
| 4 | red, green and blue have their own opacity |

**Opacity** goes from 0 (clear) to 31 (solid).

- Mixing 4: two bytes per pixel, with red in bits 10 to 14, green in 5 to 9 and blue in 0 to 4.
- Mixing 3, and the number at 28 isn't 4: two bytes per pixel, holding one value.
- Mixing 3, and the number at 28 is 4: packed. A table of 4 bytes for each row says where the row starts, counted from the start of the opacity data. A row is a list of pairs: first the opacity, then the number of pixels that have it. The row ends when its width is full.

## Open questions and notes

- dalib names the edges at 44 to 59 differently: 4 unknown bytes, width and height of the picture, left and top, width and height of the frame. For a picture that starts at 0, 0 both give the same numbers.
- The number of rows in the unpacked data can be larger than the frame. dalib takes it from the number at 32 divided by the bytes per row.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Ages_(1999_video_game)>
- [darkages-741-re, `efa.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/efa.md)
- [dalib, `EfaFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/EfaFile.cs)
- [dalib, `Graphics.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/Graphics.cs)
