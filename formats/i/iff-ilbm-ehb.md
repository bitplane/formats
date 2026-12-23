---
id: iff-ilbm-ehb
name: "IFF ILBM EHB (Extra Half-Brite)"
also_known_as: []
kinds: ["raster"]
extensions: ["iff", "ehb"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# IFF ILBM EHB (Extra Half-Brite)

Extra Half-Brite is a way to show 64 colours on the Amiga. A picture sets 32 colours, and the computer adds the same 32 at half brightness. Such a picture is an ordinary [ILBM](../i/ilbm.md) file.

## How to recognise it

An ILBM file with 6 bitplanes and 32 colours, in which bit 7 of the `CAMG` chunk is set (ArchiveTeam wiki).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| other ILBM readers | right only if they know the mode |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Extra Half Brite](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode)

## Samples

See [ILBM](../i/ilbm.md).

## Original software

See [ILBM](../i/ilbm.md).

## Related formats

- [ILBM](../i/ilbm.md): the file format
- [IFF ILBM HAM / HAM6](../i/iff-ilbm-ham-ham6.md): another special mode

## Technical specification

The first five bits of a pixel choose one of the 32 colours. If the sixth is set, the colour is half as bright (Wikipedia).

## Open questions and notes

- a mode of ILBM, not a separate format

## Sources

- Date: no source
- [Wikipedia: Amiga Halfbrite mode](https://en.wikipedia.org/wiki/Amiga_Halfbrite_mode)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
