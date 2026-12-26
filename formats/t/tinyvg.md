---
id: tinyvg
name: "TinyVG"
also_known_as: []
kinds: ["vector"]
extensions: ["tvg", "tvgt"]
mime_types: ["image/tinyvg"]
platforms: []
developers: ["Felix Queißner"]
first_released: "2021"
date_basis: "sourced; a draft"
registry_ids:
  just_solve: "TinyVG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# TinyVG

TinyVG (Tiny Vector Graphics) is a vector graphics format. It was developed by Felix Queißner. It is designed to be a simpler alternative to formats like [SVG](../s/scalable-vector-graphics.md).

## How to recognise it

Files begin with bytes `0x72 0x56 0x01`.

## Versions and variants

There is one version, number 1. The specification is still a draft. `.tvgt` is the same picture written as text.

## What opens it

| Program | What it does |
|---|---|
| TinyVG/sdk | reads and writes; turns SVG into TinyVG and draws the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://github.com/TinyVG/sdk> (written in [Zig](https://fileformats.archiveteam.org/wiki/Zig_(programming_language)))

## Documentation

- [TinyVG Specification (PDF)](https://tinyvg.tech/download/specification.pdf)
- [TinyVG Specification - GitHub project](https://github.com/TinyVG/specification)
- <https://github.com/TinyVG/specification/releases>

### More links

- [TinyVG website](https://tinyvg.tech/)
- [Announcement](https://web.archive.org/web/20211220201218/https://zig.news/xq/a-challenger-to-the-throne-of-vector-graphics-svg-is-dead-long-live-tinyvg-4on8) (archived copy)

## Samples

- <https://github.com/TinyVG/examples>

## Original software

None recorded yet.

## Related formats

- [SVG](../s/scalable-vector-graphics.md): what TinyVG files are usually made from

## Technical specification

Low byte first. After the signature and the version come the number of digits kept in each coordinate, the kind of colours, the width and the height. Then comes a table of colours, and then the drawing commands: lines, rectangles, polygons and paths. Each can be filled with one colour or with a blend of two.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TinyVG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TinyVG), CC0
- <https://github.com/TinyVG/sdk>
- <https://tinyvg.tech/download/specification.pdf>
