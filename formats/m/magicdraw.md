---
id: magicdraw
name: "MagicDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["shr", "hr"]
mime_types: []
platforms: ["TRS-80/Tandy"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "MagicDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["magicDraw"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# MagicDraw

Black-and-white pictures from MagicDraw, a drawing program for TRS-80 computers.

## How to recognise it

There is no signature. The extensions are `.shr` and `.hr`. Other formats use `.shr` too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the `.shr` picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description. A page about TRS-80 pictures by Ian Mavric, which the ArchiveTeam wiki linked, is gone.

## Samples

- [dexvert samples: magicDraw](https://sembiance.com/fileFormatSamples/image/magicDraw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The picture is 640×240 with pixels twice as high as wide, one bit each, and a 1 is white. It is packed: a byte below 128 says how many plain bytes follow, and a byte of 128 or more says how often (minus 128) to repeat the next byte.

## Open questions and notes

- RECOIL does not read `.hr`, and nothing was found about it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MagicDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MagicDraw), CC0
- [recoil: `recoil.fu` line 5370](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5370)
