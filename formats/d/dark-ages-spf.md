---
id: dark-ages-spf
name: "Dark Ages SPF image"
also_known_as: ["SPF"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spf"]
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

# Dark Ages SPF image

Pictures for the screen and for characters in talks in the online game Dark Ages. Unlike the other formats of the game it holds its own palette, or 16 bits per pixel.

## How to recognise it

There is no signature. The byte at offset 8 is 0 (palette) or 2 (16 bits), and the length of the pixel part stands right before the pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads and writes the files; some commits (7 of 187) are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `spf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/spf.md): the layout as the client reads it; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `SpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/SpfFile.cs): a reader and writer

## Samples

None recorded yet.

## Original software

- [Client 7.41](https://www.darkages.com/download/client.html) at the site of the game (Windows)
- [Clients 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups)

None of them was opened for this page.

## Related formats

- [EPF image (Nexus: The Kingdom of the Winds, Dark Ages)](../n/nexustk-epf.md): the usual format for pictures of the screen
- [Stitch pattern (SPF)](../s/stitch-spf-pattern.md): a different format with the same ending

## Technical specification

Numbers are stored with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 1 | kind of pixels: 0 = 8 bits, 2 = 16 bits |
| 9 | 1 | kind of palette, 0 when there is one |
| 10 | 2 | not known |

With 8 bits, the palette follows twice: 256 colours of 2 bytes as RGB565, then the same colours as RGB555. The game uses the one that fits the screen.

Then comes the number of frames in 4 bytes and 32 bytes for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | left |
| 2 | 2 | top |
| 4 | 2 | right |
| 6 | 2 | bottom |
| 8 | 2 | x of the centre, used if bit 0 of the flags is set |
| 10 | 2 | y of the centre, in the same way |
| 12 | 4 | flags |
| 16 | 4 | place of the pixels in the pixel part |
| 20 | 4 | bytes per row |
| 24 | 4 | number of bytes of the frame, by dalib |
| 28 | 4 | with 16 bits: where the second copy starts |

After the table stands the length of the pixel part in 4 bytes, and then the pixels, top row first and without packing.

With 16 bits each frame is stored twice: first as RGB565, then as RGB555.

## Open questions and notes

- dalib reads bytes 8 to 11 as one number. It calls the number at 28 the bytes of one of the two copies, which comes to the same place if the second copy follows the first.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Ages_(1999_video_game)>
- [darkages-741-re, `spf.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/spf.md)
- [dalib, `SpfFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/SpfFile.cs)
