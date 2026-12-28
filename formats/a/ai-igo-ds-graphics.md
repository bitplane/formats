---
id: ai-igo-ds-graphics
name: "AI Igo DS graphics (ANCL, ANCG, ANSC, ATEX, BIN)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["ancl", "ancg", "ansc", "atex", "bin", "r00"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Marvelous Entertainment"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# AI Igo DS graphics (ANCL, ANCG, ANSC, ATEX, BIN)

Graphics files of a Go game for the Nintendo DS, Itsu Demo Doko Demo Dekiru Igo (game code `AIIJ`). Tinke calls the game AI IGO DS.

## How to recognise it

`.ancl`, `.ancg`, `.ansc` and `.atex` start with a mark of four bytes. The source doesn't show its letters. `.bin` and `.r00` have no mark, and `.bin` is used for many other things.

## Versions and variants

| Ending | Contents |
|---|---|
| `.ancl` | colours |
| `.ancg` | tiles |
| `.ansc` | tile map |
| `.atex` | texture |
| `.bin` | colours, tiles and one or more maps in one file |
| `.r00` | the same, with 256 colours and one map |

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/Main.cs) (Windows, C#) | shows all of them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`ANCL.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANCL.cs), [`ANCG.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANCG.cs), [`ANSC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANSC.cs), [`ATEX.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ATEX.cs), [`BIN.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/BIN.cs) and [`R00.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/R00.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual pictures of the console
- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds of the console

## Technical specification

Numbers have the low byte first. Colours have 2 bytes with 5 bits each, red lowest. Map entries have 2 bytes: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

| File | Layout |
|---|---|
| `.ancl` | mark (4), number of colours (2), kind (2), colours from offset 8 |
| `.ancg` | mark (4), size (4), tiles of 8×8 pixels with 4 bits |
| `.ansc` | mark (4), size (2), map entries from offset 6 |
| `.atex` | mark (4), bytes of the pixels (4), width (2), height (2), texture kind (2), pixels in rows from offset 14 |

**`.bin` and `.r00`** start with three offsets of 4 bytes, counted in units of 4 bytes: palette, tiles, map. 0 means that the part is missing.

- Palette part: length of its head (4 bytes, in units of 4), length of the part (4, in units of 4, with the head), colours.
- Tile part: the same two numbers, then tiles of 8×8 pixels.
- Map part: number of maps (4), then for each map the place where it ends (4 each), in units of 4 bytes from the start of the part. Each map has width and height in tiles (2 each) and its entries.

## Open questions and notes

- A `.bin` file doesn't say how many bits a pixel has. Tinke first takes 8 bits if there is one map, and 4 bits if there are more. The user can change it.
- Tinke shows `.ansc` maps with 256×176 pixels, as the file holds no size of the picture.
- If a `.bin` file has no palette, Tinke uses one of its own.
- Still to find: the letters of the marks
- Still to find: the values of the texture kind

## Sources

- Date: [Wikipedia: list of Nintendo DS games](https://en.wikipedia.org/wiki/List_of_Nintendo_DS_games_%28D%E2%80%93I%29), 23 February 2006. Also the maker
- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): name of the game
- [`ANCL.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANCL.cs)
- [`ANCG.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANCG.cs)
- [`ANSC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ANSC.cs)
- [`ATEX.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/ATEX.cs)
- [`BIN.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/BIN.cs)
- [`R00.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/AI%20IGO%20DS/AI%20IGO%20DS/R00.cs)
