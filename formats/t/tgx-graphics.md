---
id: tgx-graphics
name: "TGX Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["tgx"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "TGX Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# TGX Graphics

A single picture from the Stronghold games. The first game came out in 2001.

## How to recognise it

No signature. The file starts with the width and the height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Gm1KonverterCrossPlatform (open source) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gm1KonverterCrossPlatform: `TgxCodec.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Codecs/TgxCodec.cs)
- [Stronghold wiki: TGX file format](http://stronghold.wikia.com/wiki/TGX_file_format) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Stronghold GM1](../s/stronghold-gm1.md): many pictures in one file, packed in the same way

## Technical specification

Low byte first. The width and the height come first, with 32 bits each. The pixels follow as a list of short commands. The top three bits of a command byte say what to do: copy pixels, skip see-through pixels, repeat a pixel, or start a new line. The other five bits give the number of pixels, minus one. Each pixel has 16 bits, five for each colour and one for transparency.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TGX_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TGX_Graphics), CC0
- <https://github.com/PodeCaradox/Gm1KonverterCrossPlatform>
- [Gm1KonverterCrossPlatform: `TgxCodec.cs`](https://github.com/PodeCaradox/Gm1KonverterCrossPlatform/blob/8402c8ddd232739052ef1de059a031a7b59fdc90/Gm1KonverterCrossPlatform.Core/Codecs/TgxCodec.cs)
