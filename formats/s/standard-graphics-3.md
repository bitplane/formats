---
id: standard-graphics-3
name: "Standard Graphics 3 (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["sg3"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Standard Graphics 3 (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sg3"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Standard Graphics 3 (Atari)

A screen of the Atari 8-bit computers in graphics mode 3, which has large blocks in four colours.

## How to recognise it

No signature. The file is always 240 bytes long.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout comes from RECOIL.

- [AtariAge: Graphics 3 planner](https://atariage.com/forums/topic/225305-graphics-3-planner-early-beta-version/) (not checked: the site refuses automated readers)

## Samples

- [dexvert samples: sg3](https://sembiance.com/fileFormatSamples/image/sg3/)

## Original software

Not found. archive.org was searched, titles and full text, without a result, and the list of a [collection of Atari 8-bit files](https://archive.org/details/atari-8bit-non-tosec-coll) has no file with this name.

## Related formats

None known.

## Technical specification

40x24 blocks with two bits each, top line first. The colours are not in the file, so RECOIL uses the computer's standard ones. From [RECOIL's `recoil.fu`, line 16619](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16619).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Standard_Graphics_3_(Atari)), CC0
- [recoil: `recoil.fu` line 16619](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16619)
