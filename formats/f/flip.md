---
id: flip
name: "FLIP"
also_known_as: []
kinds: ["animation"]
extensions: ["fbi"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "FLIP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fbi"]
opened_by: "open tool"
status: researched
needs: []
---

# FLIP

FLIP is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

Extension `.fbi`. Files begin with `F0 38`, the load address.

Names other tools give it: `SysEx File` (wrong), `FLIP Bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: fbi](https://sembiance.com/fileFormatSamples/image/fbi/)

## Original software

- [FLIP 1.33](https://csdb.dk/release/?id=158849), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)
- [FLI Graph](../f/fli-graph.md): packed in the same way

## Technical specification

From RECOIL: always packed, and unpacked from the end of the file backwards. The third byte is the escape byte. Unpacked, there are 1,000 bytes of colours, eight sets of screen colours from offset 1,024 and the bitmap from offset 9,216.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FLIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLIP), CC0
- [recoil: `recoil.fu` line 11190](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11190)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FLIP Bitmap)
