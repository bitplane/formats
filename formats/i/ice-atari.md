---
id: ice-atari
name: "ICE (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["icn", "imn", "ipc", "ip2"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ICE (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iceStar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# ICE (Atari)

ICE is a set of similar graphics formats for the Atari computers with unknown origin.

Formats:
- ICE CIN (.ICN)
- ICE MIN (.IMN)
- ICE PCIN (.IPC)
- ICE PCIN+ (.IP2)

## How to recognise it

There is no signature. The first byte is the number of the mode.

## Versions and variants

| Extension | Name | Source |
|---|---|---|
| `.icn` | ICE CIN | ArchiveTeam wiki |
| `.imn` | ICE MIN | ArchiveTeam wiki |
| `.ipc` | ICE PCIN | ArchiveTeam wiki |
| `.ip2` | ICE PCIN+ | ArchiveTeam wiki |

Each has several modes. RECOIL tells them apart by the first byte of the file.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: iceStar](https://sembiance.com/fileFormatSamples/image/iceStar/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a mode byte, the colours, and then one or two sets of character shapes. The shapes are shown in a fixed order, so the file has no list of characters. Most modes show two pictures in turn, to get more colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICE_(Atari)), CC0
- [recoil: `recoil.fu` line 19544](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19544)
