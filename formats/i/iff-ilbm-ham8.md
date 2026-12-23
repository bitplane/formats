---
id: iff-ilbm-ham8
name: "IFF ILBM HAM8"
also_known_as: []
kinds: ["raster"]
extensions: ["ham8", "iff"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# IFF ILBM HAM8

HAM8 is the later form of Hold-And-Modify, for Amiga computers with the AGA graphics chips of 1992. It has 8 bits per pixel and can show 262,144 colours.

## How to recognise it

An ILBM file with 8 bitplanes (rarely 7) and 64 colours, in which bit 11 of the `CAMG` chunk is set (ArchiveTeam wiki).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Hold-And-Modify](https://en.wikipedia.org/wiki/Hold-And-Modify)

## Samples

See [ILBM](../i/ilbm.md).

## Original software

See [ILBM](../i/ilbm.md).

## Related formats

- [IFF ILBM HAM / HAM6](../i/iff-ilbm-ham-ham6.md): the older form

## Technical specification

As in [HAM6](../i/iff-ilbm-ham-ham6.md), but with 6 bits for the value, so there are 64 colours to choose from.

## Open questions and notes

None recorded yet.

## Sources

- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- Date: [Wikipedia: Advanced Graphics Architecture](https://en.wikipedia.org/wiki/Advanced_Graphics_Architecture) (the graphics chips that brought the mode)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
