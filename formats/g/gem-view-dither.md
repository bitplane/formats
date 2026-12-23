---
id: gem-view-dither
name: "GEM-View Dither"
also_known_as: []
kinds: ["raster"]
extensions: ["dit"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "GEM-View Dither"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gemViewDither"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GEM-View Dither

A dither pattern of GEM-View, a picture viewer for the Atari ST. Such a pattern tells a program how to show shades of grey with black and white dots.

## How to recognise it

Extension `.dit`, 266 bytes. Files begin with `B&W256` and usually `00 10 00 10` (TrID, from 44 files).

Names other tools give it: `GEM-View Dither`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | shows it as a small grey picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: gemViewDither](https://sembiance.com/fileFormatSamples/image/gemViewDither/)

## Original software

- [GEM-View](https://www.atariuptodate.de/en/768/gem-view), Atari ST

## Related formats

None recorded yet.

## Technical specification

From wuimg: big-endian. `B&W256`, width, height, then one byte per pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GEM-View_Dither), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (GEM-View Dither)
