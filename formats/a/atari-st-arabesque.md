---
id: atari-st-arabesque
name: "Atari ST Arabesque"
also_known_as: ["Arabesque Professional bitmap", "ESO8"]
kinds: ["raster"]
extensions: ["abm", "puf"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Shift Computer"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["arabesqueBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari ST Arabesque

Black and white pictures from Arabesque, a drawing program for the Atari ST by Shift Computer.

## How to recognise it

The file starts with one of the names `ESO88a`, `ESO88b` and `ESO89a`. The extensions are `.abm` and `.puf`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ESO88a | not found | The first form; no table of block sizes | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c) |
| ESO88b | not found | Sizes of four blocks after the header | as above |
| ESO89a | not found | Number of blocks, up to 4, and their sizes | as above |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: "STAD PAC, Arabesque" share one decoder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c), a reader with notes on the header

## Samples

- [dexvert samples: arabesqueBitmap](https://sembiance.com/fileFormatSamples/image/arabesqueBitmap/)

## Original software

None recorded yet.

## Related formats

- [Arabesque Professional vector drawing](../a/arabesque-professional-vector-drawing.md): drawings from the same program
- [STAD](../s/stad-pac.md): uses the same way of packing

## Technical specification

From wuimg's source. Numbers are big-endian. The header has the 6-byte name, the width and the height (2 bytes each), and, depending on the version, the sizes of the blocks. The packed picture follows, one bit per pixel.

## Open questions and notes

- Atarimania dates Arabesque Professional to 1990. The names suggest 1988 and 1989 for the format, but no source says so.

## Sources

- Date: no source
- [wuimg: `src/lib/atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c)
- [wuimg: `atari.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/atari.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Arabesque Professional bitmapped drawing`
