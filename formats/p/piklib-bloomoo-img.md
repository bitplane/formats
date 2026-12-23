---
id: piklib-bloomoo-img
name: "Piklib / BlooMoo IMG"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Aidem Media"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["piklibGraphicData"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Piklib / BlooMoo IMG

The picture format of Piklib and BlooMoo, game engines made by Aidem Media.

## How to recognise it

Begins `PIK` and a zero byte. Another picture format also uses the extension `.img`: see [GEM IMG](../g/gem-raster.md).

## Versions and variants

| Kind | What differs |
|---|---|
| 16-bit | 5, 6 and 5 bits for the colours |
| 15-bit | 5 bits for each colour |
| with or without a mask | the mask has 8 bits per pixel |
| plain or compressed | set by a field in the header |

From [wuimg: `src/lib/piklib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/piklib.c). The engines keep animations in a separate format, `.ann`.

## What opens it

| Program | What it does |
|---|---|
| AM-transcoder | separate converter: turns .img into PNG and .ann into several PNGs, and back |
| wuimg | partial: uncompressed files only, by its own source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `piklib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/piklib.c), with the header layout
- [AM-transcoder](https://github.com/mysliwy112/AM-transcoder)

## Samples

- [dexvert samples: piklibGraphicData](https://sembiance.com/fileFormatSamples/image/piklibGraphicData/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A 40-byte header, low byte first: signature, width, height, colour depth, size of the colour data, two fields that include a compression number, and the size of the mask. The colours follow, then the mask. If the data is compressed, its full and packed sizes come before it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/mysliwy112/AM-transcoder>
- [wuimg: `src/lib/piklib.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/piklib.c)
