---
id: iff-acbm
name: "IFF ACBM (continuous bitmap)"
also_known_as: []
kinds: ["raster"]
extensions: ["acbm", "iff"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/301"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# IFF ACBM (continuous bitmap)

ACBM is a kind of [ILBM](../i/ilbm.md) made for programs in AmigaBASIC. It keeps the picture in the same order as the computer's memory, so that a program can load it fast.

## How to recognise it

Files begin with `FORM`, with `ACBM` at offset 8. PRONOM: [x-fmt/301](https://pronom.nationalarchives.gov.uk/x-fmt/301).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| FFmpeg | accepts the type; whether it gives the right picture was not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The ArchiveTeam wiki has a short note under [ILBM](http://fileformats.archiveteam.org/wiki/ILBM)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [ILBM](../i/ilbm.md): the main format

## Technical specification

The same as ILBM, except for the name and the picture data. The data is in a chunk named `ABIT`, with one whole bitplane after another and no packing (ArchiveTeam wiki, for the order).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
