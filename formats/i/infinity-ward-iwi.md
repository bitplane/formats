---
id: infinity-ward-iwi
name: "Infinity Ward IWI"
also_known_as: []
kinds: ["texture"]
extensions: ["iwi"]
mime_types: []
platforms: ["Windows"]
developers: ["Infinity Ward"]
first_released: "2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# Infinity Ward IWI

IWI is the texture format of the Call of Duty games by Infinity Ward.

## How to recognise it

Files begin with `IWi` and a version byte. TrID's 8 files have version 6.

## Versions and variants

None were compared.

## What opens it

| Program | What it does |
|---|---|
| [iwi2dds](https://github.com/mauserzjeh/iwi2dds) (Go) | converts to DDS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- Call of Duty, a series of games

## Related formats

None recorded yet.

## Technical specification

From iwi2dds: the pixels are plain (32, 24, 16 or 8 bits) or packed as DXT1, DXT3 or DXT5. The header was not written down.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Call_of_Duty_(video_game)>
- <https://github.com/mauserzjeh/iwi2dds>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Infinity Ward Image bitmap)
