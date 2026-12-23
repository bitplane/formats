---
id: din
name: "DIN"
also_known_as: []
kinds: ["raster"]
extensions: ["din"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "DIN"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["din"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# DIN

DIN is a picture format for Atari 8-bit computers. It shows two frames in turn, one in a fine two-colour text mode and one in a four-colour text mode, both made from redefined characters. Together they give up to 10 colours at 320 by 192.

## How to recognise it

Extension `.din`. Files are exactly 17,351 bytes long and the first byte is `03`.

## Versions and variants

No versions are known. RECOIL reads it with the same code as the Interlace Character Editor formats.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both frames, blended; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: din](https://sembiance.com/fileFormatSamples/image/din/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a type byte (3), six colour bytes, 16,384 bytes of character shapes and a 960-byte screen of 40 by 24 characters used by both frames. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DIN>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DIN), CC0
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
- [RECOIL: `recoil.fu` line 19240](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19240) (`DecodeAtari8Ice`, mode 3)
