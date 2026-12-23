---
id: sketch-paddles
name: "Sketch-PadDles"
also_known_as: []
kinds: ["raster"]
extensions: ["skp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Víctor Parada"]
first_released: "2017"
date_basis: "sourced"
registry_ids:
  just_solve: "Sketch-PadDles"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sketchPaddles"]
opened_by: "open tool"
status: researched
needs: []
---

# Sketch-PadDles

The picture file of Sketch-PadDles, a small drawing game for Atari 8-bit computers. It was written in March 2017 for a contest for BASIC programs of ten lines.

## How to recognise it

No signature. RECOIL accepts only files of 7680 bytes. The wiki also gives a signature, ASCII "`tm89PS`". RECOIL does not look for it.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: sketchPaddles](https://sembiance.com/fileFormatSamples/image/sketchPaddles/)

## Original software

- [Sketch-PadDles](http://www.vitoco.cl/atari/10liner/SKETCH/) on its author's site; it writes and reads the files

## Related formats

None known.

## Technical specification

A plain copy of an Atari screen of 160x192 pixels, two bits each, top line first. The colours are fixed and not in the file. From [RECOIL's `recoil.fu`, line 16854](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16854).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Sketch-PadDles>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sketch-PadDles), CC0
- [recoil: `recoil.fu` line 16854](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16854)
- <http://www.vitoco.cl/atari/10liner/SKETCH/>
