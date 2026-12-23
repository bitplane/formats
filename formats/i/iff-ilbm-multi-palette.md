---
id: iff-ilbm-multi-palette
name: "IFF ILBM multi-palette (PCHG, CTBL, Dynamic HiRes)"
also_known_as: []
kinds: ["raster"]
extensions: ["dhr", "mp", "beam"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# IFF ILBM multi-palette (PCHG, CTBL, Dynamic HiRes)

Amiga pictures that change their colours from line to line, to show more colours at once. They are [ILBM](../i/ilbm.md) files with one extra chunk.

## How to recognise it

An ILBM file with a chunk `PCHG`, `CTBL` or `BEAM`.

## Versions and variants

| Chunk | Name | Source |
|---|---|---|
| `CTBL`, with `DYCP` | NewTek Dynamic HAM | ArchiveTeam wiki, TrID |
| `BEAM` | the same layout as `CTBL` | RECOIL |
| `PCHG` | Palette Changes | ArchiveTeam wiki, TrID |
| `SHAM` | [Sliced HAM](../i/iff-ilbm-sham.md) | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [ILBM](../i/ilbm.md): the file format

## Technical specification

From RECOIL: `CTBL` has the same number of colours for every line, with 2 bytes each. `PCHG` lists only the changes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Newtek Dynamic HAM bitmap)
