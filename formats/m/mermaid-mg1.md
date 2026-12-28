---
id: mermaid-mg1
name: "Mermaid MG1 and MG2 picture"
also_known_as: ["MG1", "MG2"]
kinds: ["raster"]
extensions: ["mg1", "mg2"]
mime_types: []
platforms: ["Windows"]
developers: ["Mermaid"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the game"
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

# Mermaid MG1 and MG2 picture

A Windows bitmap of the visual novel maker Mermaid whose pixels are cut into tiles and stored in another order. The header is unchanged, so other programs should show it as a scrambled picture.

## How to recognise it

The file is a [BMP](../b/bmp.md) file by its header, with 24 or 32 bits per pixel. Only the ending, `.mg1` or `.mg2`, tells it apart.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | puts the tiles in order and shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMG1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mermaid/ImageMG1.cs): the order of the tiles

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The maker's site was not found.

## Related formats

- [BMP](../b/bmp.md): the format of the header
- [Mermaid GP1 picture](../m/mermaid-gp1.md): another format of the same maker

## Technical specification

The header is that of a [BMP](../b/bmp.md) file. Offset 0x0A holds the place of the pixels, as usual there.

The picture is cut into n × n tiles. For MG1, n is 5. For MG2, n is the width divided by 32. A tile is as many rows high as the height divided by n, rounded up. A tile is as many bytes wide as a row divided by n, rounded down.

The pieces are stored like this:

1. for each row inside a tile, from the lowest one to the top one;
2. for each column of tiles, from the last one to the first;
3. for each band of tiles, from the top one to the bottom one:
4. the bytes of that row, in that tile.

A row that lies below the bottom edge of the picture still takes up its bytes in the file; they are skipped.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- If a row can't be divided by n without a rest, GARbro counts one more band of tiles, which lies below the picture and is skipped. Whether the files are made like that isn't known.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageMG1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mermaid/ImageMG1.cs)
