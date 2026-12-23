---
id: hard-interlace-picture
name: "Hard Interlace Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["hip", "hps"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Hard Interlace Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hip"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Hard Interlace Picture

Hard Interlace Picture is a picture mode for the Atari 8-bit computers. It shows two pictures in turn, one with 9 shades and one with 16, so that the eye sees more shades of grey.

## How to recognise it

There is no signature. The size depends on the height: 80 bytes for each line, and 12 more if there are headers.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.hip` | plain, with or without the headers of an Atari program file | RECOIL |
| `.hps` | packed | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hip](https://sembiance.com/fileFormatSamples/image/hip/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two pictures, each with 40 bytes per line and 4 bits per pixel, at most 240 lines. Each may have a 6-byte header with its place in memory.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hard_Interlace_Picture), CC0
- [recoil: `recoil.fu` line 17767](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17767)
