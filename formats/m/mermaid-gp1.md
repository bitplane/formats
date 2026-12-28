---
id: mermaid-gp1
name: "Mermaid GP1 picture"
also_known_as: ["GP1"]
kinds: ["raster"]
extensions: ["gp1"]
mime_types: []
platforms: ["Windows"]
developers: ["Mermaid"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Mermaid GP1 picture

A picture with 24 bits per pixel, packed with runs, from the visual novel maker Mermaid.

## How to recognise it

There is no signature. GARbro goes by the ending `.gp1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGP1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mermaid/ImageGP1.cs): the header and the runs

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The maker's site was not found.

## Related formats

- [Mermaid MG1 and MG2 picture](../m/mermaid-mg1.md): another format of the same maker

## Technical specification

- Offset 0, 4 bytes: width, low byte first.
- Offset 4, 4 bytes: height, low byte first.
- Offset 8: three parts, one after the other: all blue values, all green ones, all red ones. The top row comes first, without padding.

A control byte n of up to 50 means: n plain bytes follow. A larger n means: the next byte is repeated n − 50 times.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageGP1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mermaid/ImageGP1.cs)
