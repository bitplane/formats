---
id: studio-ego-ant
name: "Studio e.go! ANT picture"
also_known_as: ["ANTI"]
kinds: ["raster"]
extensions: ["ant"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio e.go!"]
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
needs: ["date", "samples", "documentation"]
---

# Studio e.go! ANT picture

A 32-bit picture from games of the Japanese maker Studio e.go!, in which clear pixels are left out.

## How to recognise it

The file starts with `ANTI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageANT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioEgo/ImageANT.cs)

## Samples

None recorded yet.

## Original software

- [Castle Fantasia: Seima Taisen](https://archive.org/details/CastleFantasiaSeimaTaisenCht), Windows, 1999, the version in Chinese for Taiwan. The games were changed there for [all ages](https://en.wikipedia.org/wiki/Studio_e.go!). Whether this one has the format is unproven

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `ANTI` |
| 0x04 | 8 | not known |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 4 | not known |
| 0x18 | | rows, the top row first |

A row is a list of these, by the first byte:

- Not 0: this is the alpha value, and blue, green and red follow.
- 0, then a number that isn't 0: skip that many clear pixels.
- 0, 0: the end of the row.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageANT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/StudioEgo/ImageANT.cs)
