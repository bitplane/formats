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

A picture format from computer games for the Japanese PC-98 computers. IDES is the name of a game maker. It is the same format as [PC-98 GPC](../a/adv98-gpc.md); that page has the full description.

## How to recognise it

Files begin with `PC98)GPCFILE`, three spaces and a zero byte.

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

See [PC-98 GPC](../a/adv98-gpc.md).

## Samples

- [dexvert samples: idesGPC](https://sembiance.com/fileFormatSamples/image/idesGPC/)

## Original software

None found yet.

## Related formats

- [PC-98 GPC (GPC, GPA)](../a/adv98-gpc.md): the same format, with its animations

## Technical specification

From GARbro: little-endian. The header has the line order at offset 16 and the places of the colours and the picture at offsets 20 and 24. There are 16 colours in four bitplanes, packed with bit masks that mark which bytes are stored. The steps are on the page [PC-98 GPC](../a/adv98-gpc.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/pc98.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/pc98.c)
- [GARbro](https://github.com/morkt/GARbro), `Adv98/ImageGPC.cs`
