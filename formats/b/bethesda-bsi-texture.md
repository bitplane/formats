---
id: bethesda-bsi-texture
name: "Bethesda BSI texture"
also_known_as: ["BSI"]
kinds: ["texture"]
extensions: ["bsi"]
mime_types: []
platforms: []
developers: ["Bethesda Softworks"]
first_released: "1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bethesdaBSITexture"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Bethesda BSI texture

A texture from games by Bethesda Softworks of the 1990s, such as The Elder Scrolls II: Daggerfall.

## How to recognise it

There are three starts: `IFHD`, `BSIF` and, as TrID found, `BHDR`. The extension is `.bsi`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `IFHD` | not found | Can have its own palette; can be packed by lines | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c) |
| `BSIF` | not found | No palette, never packed | as above |
| `BHDR` | not found | Starts with the picture header; not in wuimg | [TrID](https://mark0.net/soft-trid-e.html) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: plain and by-line packing; others refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c), a reader with notes on the layout

## Samples

- [dexvert samples: bethesdaBSITexture](https://sembiance.com/fileFormatSamples/image/bethesdaBSITexture/)

## Original software

None recorded yet.

## Related formats

- [GXA](../g/gxa-bethesda-softworks.md): another picture format by the same company

## Technical specification

From wuimg's source. The file is made of chunks with a four-letter name and a big-endian length, but the numbers inside are little-endian. `BHDR` has 26 bytes: width at offset 4, height at 6, number of pictures at 14 and the packing at 24 (0 or 4). `CMAP` is a palette of 256 colours with values from 0 to 63. `DATA` holds the pixels, one byte each, and `END ` closes the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [wuimg: `src/lib/bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [wuimg: `bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Bethesda Image texture`
