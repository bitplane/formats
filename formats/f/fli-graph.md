---
id: fli-graph
name: "FLI Graph"
also_known_as: []
kinds: ["raster"]
extensions: ["bml", "fli"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "FLI Graph"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fliGraph"]
opened_by: "open tool"
status: researched
needs: []
---

# FLI Graph

FLI Graph is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

`.bml` files are exactly 17474 bytes long

`.fli` files are exactly 17409 bytes long

Names other tools give it: `FLI :bfli:`.

## Versions and variants

| Extension | Difference | Source |
|---|---|---|
| `.fli` | plain, 17,409 bytes | RECOIL |
| `.bml` | plain, 17,474 bytes, with a background colour for each line | RECOIL |
| `.bml` | packed | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all three kinds; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: fliGraph](https://sembiance.com/fileFormatSamples/image/fliGraph/)

## Original software

- [FLI Graph 1.1](https://commodore.software/downloads/download/43-hi-res-graphics-editors/729-fli-graph-v1-1), Commodore 64
- [FLI Graph 1.8](https://csdb.dk/release/?id=47644) and [2.2 by Black Mail](https://csdb.dk/release/?id=3773) (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)

## Technical specification

From RECOIL, for `.fli`: a 2-byte load address, 1,000 bytes of colours at offset 2, eight sets of screen colours from offset 1,026, and the bitmap from offset 9,218. `.bml` files have 256 more bytes near the start, for the background colours. Packed files are unpacked from the end backwards.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=47644>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLI_Graph), CC0
- [dexvert: `src/format/image/fliGraph.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fliGraph.js)
- [recoil: `recoil.fu` line 11200](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11200)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 64
