---
id: ivory-moe
name: "Ivory MOE and SHW picture"
also_known_as: ["MOE", "SHW"]
kinds: ["raster"]
extensions: ["moe", "shw"]
mime_types: []
platforms: ["Windows"]
developers: ["Ivory"]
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

# Ivory MOE and SHW picture

Two simple run-length packed pictures from games made with what GARbro calls the Ivory engine: true colour in `.moe`, and 17 steps of grey, which seem to be shadows or alpha, in `.shw`.

## How to recognise it

There is no signature. GARbro goes by the ending and checks that the runs fill the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMOE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageMOE.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Triangle Heart (1998) and Happy Breeding, games by Ivory. The web archive has no copies of ivory-soft.com.

## Related formats

- [Ivory MMD picture](../i/ivory-mmd.md): other files with the ending `.moe`
- [Ivory SG picture](../i/ivory-sg.md): the later format

## Technical specification

The width and the height come first, two bytes each, low byte first. GARbro allows up to 800 × 600. Then come the packed pixels, top row first.

- **Code 00 to 7F:** one pixel follows; it is written as many times as the code says.
- **Code 80 to FF:** the low seven bits say how many plain pixels follow.

In `.moe` a pixel is blue, green, red. In `.shw` it is one byte from 0 to 16; GARbro shows 0 as black and 16 as white.

## Open questions and notes

- That `.shw` holds shadows is a guess from the ending. GARbro only calls the values alpha.

## Sources

- Date: no source
- [GARbro, `ImageMOE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ivory/ImageMOE.cs)
