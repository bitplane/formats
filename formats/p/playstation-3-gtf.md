---
id: playstation-3-gtf
name: "PlayStation 3 GTF"
also_known_as: ["Graphics Texture Format"]
kinds: ["texture"]
extensions: ["gtf"]
mime_types: []
platforms: ["PlayStation 3"]
developers: ["Sony"]
first_released: "2006"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# PlayStation 3 GTF

A texture file used in PlayStation 3 games. It holds one or more textures.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GtfDdsSharp | converts to and from DDS; reads files with several textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://research.ncl.ac.uk/game/mastersdegree/workshops/ps3introductiontogcm/GCM%20Texturing.pdf>
- [GtfDdsSharp: `GtfHeader.cs`](https://github.com/udaya-x2/GtfDdsSharp/blob/main/src/GtfDdsSharp/GtfHeader.cs)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): the similar format on the PC, which it converts to

## Technical specification

The header holds a version, the total size of the textures and their number. A description of each texture and the picture data follow. More detail was not found in a source that could be opened; the PS3 developer wiki refuses automatic readers.

## Open questions and notes

- The date is that of the console.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_3>
- <https://udaya-x2.github.io/GtfDdsSharp/guides/intro.html>
- <https://github.com/udaya-x2/GtfDdsSharp/blob/main/src/GtfDdsSharp/GtfHeader.cs>
