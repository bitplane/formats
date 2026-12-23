---
id: ides-gpc
name: "IDES GPC"
also_known_as: []
kinds: ["raster"]
extensions: ["gpc"]
mime_types: []
platforms: ["PC-98"]
developers: []
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["idesGPC"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# IDES GPC

A picture format from computer games for the Japanese PC-98 computers. IDES is the name of a game maker.

## How to recognise it

Files begin with `PC98` (GARbro).

Names other tools give it: `IDES GPC Image`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GARbro (C#) | decodes the picture |
| wuimg | decodes the picture; its author notes one game file that comes out wrong |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: idesGPC](https://sembiance.com/fileFormatSamples/image/idesGPC/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From GARbro: little-endian. The header has the line order at offset 16 and the places of the colours and the picture at offsets 20 and 24. There are 16 colours in four bitplanes, packed with bit masks that mark which bytes are stored.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/pc98.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pc98.c)
- [GARbro](https://github.com/morkt/GARbro), `Adv98/ImageGPC.cs`
