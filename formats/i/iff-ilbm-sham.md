---
id: iff-ilbm-sham
name: "IFF ILBM SHAM (sliced HAM)"
also_known_as: []
kinds: ["raster"]
extensions: ["sham"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1989"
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

# IFF ILBM SHAM (sliced HAM)

Sliced HAM is a kind of [HAM](../i/iff-ilbm-ham-ham6.md) picture with 16 new colours on each line. This makes the picture cleaner.

## How to recognise it

An ILBM file with a chunk `SHAM`.

## Versions and variants

RECOIL knows two kinds: with new colours for each line, or for every second line of a picture with twice as many lines.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify), about SHAM

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [IFF ILBM multi-palette (PCHG, CTBL, Dynamic HiRes)](../i/iff-ilbm-multi-palette.md): other formats with the same idea

## Technical specification

From RECOIL: the `SHAM` chunk has two zero bytes and then 32 bytes for each line: 16 colours with 2 bytes each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Sliced HAM bitmap)
