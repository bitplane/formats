---
id: iff-ilbm-ham-ham6
name: "IFF ILBM HAM / HAM6"
also_known_as: []
kinds: ["raster"]
extensions: ["ham", "ham6", "iff"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1985"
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

# IFF ILBM HAM / HAM6

Hold-And-Modify (HAM) is a trick to show all 4,096 colours of the Amiga at once. Most pixels only change one part of the colour of the pixel before them. Such a picture is an ordinary [ILBM](../i/ilbm.md) file.

## How to recognise it

An ILBM file with 6 bitplanes (rarely 5) and 16 colours, in which bit 11 of the `CAMG` chunk is set (ArchiveTeam wiki).

## Versions and variants

- [IFF ILBM HAM8](../i/iff-ilbm-ham8.md): the later form with 8 bits
- [IFF ILBM SHAM (sliced HAM)](../i/iff-ilbm-sham.md) and [IFF ILBM multi-palette (PCHG, CTBL, Dynamic HiRes)](../i/iff-ilbm-multi-palette.md): forms with new colours on each line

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

- [ILBM](../i/ilbm.md): the file format

## Technical specification

Each pixel has 6 bits. If the top two are 0, the other four choose one of 16 colours. Otherwise they are a new value for red, green or blue, and the rest stays as in the pixel to the left (Wikipedia).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Hold-And-Modify>
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
