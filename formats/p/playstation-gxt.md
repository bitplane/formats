---
id: playstation-gxt
name: "PlayStation GXT (Vita)"
also_known_as: []
kinds: ["texture"]
extensions: ["gxt"]
mime_types: []
platforms: ["PlayStation Vita"]
developers: ["Sony"]
first_released: "2011"
date_basis: "sourced limit: the year the console came out"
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

# PlayStation GXT (Vita)

A texture file used in PlayStation Vita games. It can hold several textures.

## How to recognise it

Begins `GXT`.

## Versions and variants

| Version number in the file | Scarlet's name |
|---|---|
| 0x10000001 | 1.01 |
| 0x10000002 | 2.01 |
| 0x10000003 | 3.01 |

The description of each texture differs between them. From [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/master/Scarlet.IO.ImageFormats/GXT.cs).

## What opens it

| Program | What it does |
|---|---|
| Scarlet | reads the three versions above; converts to PNG |
| GXTConvert | older converter to PNG by the same author; its page sends users to Scarlet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scarlet: `GXT.cs`](https://github.com/xdanieldzd/Scarlet/blob/master/Scarlet.IO.ImageFormats/GXT.cs)
- [GXTConvert](https://github.com/xdanieldzd/GXTConvert), with a list of games that use the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [GNF](../p/playstation-4-gnf.md): the PlayStation 4 texture file

## Technical specification

Low byte first. The header gives the version and the number of textures, followed by a description of each. Some files have an extra block, which Scarlet calls BUV.

## Open questions and notes

- The date is that of the console.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_Vita>
- <https://github.com/xdanieldzd/GXTConvert>
- <https://github.com/xdanieldzd/Scarlet/blob/master/Scarlet.IO.ImageFormats/GXT.cs>
