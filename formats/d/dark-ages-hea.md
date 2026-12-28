---
id: dark-ages-hea
name: "Dark Ages HEA light mask"
also_known_as: ["HEA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["hea"]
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

# Dark Ages HEA light mask

Light maps for dark places in the online game Dark Ages. A file is one large grey picture that covers a whole map and says how bright each point is. The rows are packed as runs.

## How to recognise it

There is no signature. The first five numbers are 0, 640, 480, 640, 480.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads and writes the files; some commits (7 of 187) are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `hea.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/hea.md): the layout, checked against 34 files; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `HeaFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/HeaFile.cs): a reader and writer

## Samples

None recorded yet.

## Original software

- [Client 7.41](https://www.darkages.com/download/client.html) at the site of the game (Windows)
- [Clients 7.39, 7.40 and 7.41](https://archive.org/details/DarkAgesKruSetups)

None of them was opened for this page.

## Related formats

- [Dark Ages ground tiles](../d/dark-ages-tile-bank.md): the ground that the light falls on

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 0 |
| 4 | 640, width of the screen |
| 8 | 480, height of the screen |
| 12 | 640 |
| 16 | 480 |
| 20 | width of the map in tiles |
| 24 | height of the map in tiles |
| 28 | width of the picture: 28 × (map width + map height) + 1,280 |
| 32 | height of the picture: 14 × (map width + map height) + 960 |
| 36 | number of bands: width of the picture divided by 1,000, rounded up |

After the header come, in this order:

1. For each band, the column where it starts: 0, 1000, 2000 and so on.
2. For each band, one number for each row of the picture. It says where the runs of that row and band start. It counts units of 2 bytes from the start of the runs.
3. The runs.

A run has 2 bytes: the brightness and the number of pixels. Rows go from top to bottom. The bands are only places to start reading; the runs of a row go on from one band to the next.

The brightness goes from 0 (dark) to 32 (full).

## Open questions and notes

- darkages-741-re says that only the low 6 bits of the first byte are the brightness. dalib uses the whole byte.
- darkages-741-re also says that the client works out which band it needs but then always starts with the first.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dark_Ages_(1999_video_game)>
- [darkages-741-re, `hea.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/hea.md)
- [dalib, `HeaFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/HeaFile.cs)
