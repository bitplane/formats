---
id: nine-dragons-x3d
name: "9Dragons model (X3D)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["x3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Indy21"]
first_released: "<=2007"
date_basis: "sourced limit: the public test of the game in February 2007"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# 9Dragons model (X3D)

Characters and objects of the online game 9Dragons. This is not the X3D of the Web3D Consortium, which is text and has the same ending.

## How to recognise it

The file begins with `01 AE 00 00`, then a floating-point number near 0.72 or 0.73.

## Versions and variants

The second number acts as a version. With 0.72 a corner point has 32 bytes and a part one texture; with 0.73 it has 40 bytes and a part two textures.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis by Tsukihime: [`fmt_9Dragon_x3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_9Dragon_x3d.py)

## Samples

None recorded yet.

## Original software

- [9Dragons](https://store.steampowered.com/app/390100), Windows, at Steam, free to play: a later edition by Masang Soft. That it still has the same files is not proven
- [GamesCampus downloaders](https://archive.org/details/GCGamesCampus9DragonsLegendOfEddaShotOnlineDownloaderOnly), 2011: only the small program that fetched the client of 9Dragons, not the client

## Related formats

- [X3D](../x/x3d.md) is the other format with this ending

## Technical specification

Numbers have the low byte first. Texts have their length in front, 4 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 44,545 |
| 4 | 4 | version, a floating-point number: 0.72 or 0.73 |
| 8 | 60 | not known |
| 68 | 4 | number of parts |

Each part:

1. a number, the name, a number, a second name;
2. a matrix of 16 floating-point numbers;
3. the name of the texture, in version 0.73 of two textures; they lie in a folder `textures`;
4. number of corner points, then the corner points: position, normal (3 floating-point numbers each), texture coordinates (2). In version 0.73 there are 8 more bytes;
5. number of indices, then the indices, 2 bytes each, three for a triangle;
6. number of the entries with weights. If it isn't 0, each entry has a count and as many pairs of a weight (floating-point number) and a bone (4 bytes). A list of 2-byte numbers with its count follows.

## Open questions and notes

- The plug-in skips the matrix, the weights and the bones.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date, maker: [Worthplaying, 8 February 2007](https://worthplaying.com/article/2007/2/8/news/39633-acclaim-opens-9dragons-beta-test-screens/)
- [`fmt_9Dragon_x3d.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_9Dragon_x3d.py)
