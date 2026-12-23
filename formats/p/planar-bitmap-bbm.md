---
id: planar-bitmap-bbm
name: "Planar bitmap BBM (PC)"
also_known_as: []
kinds: ["raster"]
extensions: ["bbm"]
mime_types: []
platforms: ["PC"]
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
needs: ["date", "versions", "specification", "samples"]
---

# Planar bitmap BBM (PC)

A `.bbm` picture on the PC, as listed by RECOIL. RECOIL reads it with its ordinary IFF decoder, so it is probably not a separate format from ILBM or PBM.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads it as IFF: ILBM, PBM and related kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL: list of formats](https://recoil.sourceforge.net/formats.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): the format this seems to be

## Technical specification

See ILBM: a `FORM` of tagged blocks, high byte first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
