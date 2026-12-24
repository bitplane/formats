---
id: symbos-graphic
name: "SymbOS graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["sgx"]
mime_types: []
platforms: ["Amstrad CPC", "MSX"]
developers: []
first_released: "~2006"
date_basis: "sourced"
registry_ids:
  just_solve: "SymbOS graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["symbOSGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# SymbOS graphic

SymbOS graphic is a raster image file format associated with SymbOS operating system, and used mainly on  Amstrad CPC, MSX, MSX2.

## How to recognise it

No signature. The first byte is the width of the first part in bytes, from 1 to 63, or 64 for a part with a longer header.

## Versions and variants

| Start of a part | Colours | Header |
|---|---|---|
| 1 to 63 | 4 | 3 bytes |
| 64 | 16 | 8 bytes |

From RECOIL.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads parts with 4 colours, and 16-colour parts with the longer header; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- <http://www.cpcwiki.eu/index.php/Format:SGX_(SymbOS_graphic_files)>

## Samples

- [dexvert samples: symbOSGraphic](https://sembiance.com/fileFormatSamples/image/symbOSGraphic/)

## Original software

None recorded yet.

## Related formats

- [SymbOS font](../s/symbos-font.md): the letters of the same system

## Technical specification

A picture is made of parts that lie side by side. A small part has its width in bytes, its width in pixels and its height, one byte each. The longer header has 16-bit numbers, low byte first. A byte of 255 starts a new row of parts, and a byte of 0 ends the file. There is no palette. From [RECOIL's `recoil.fu`, line 6287](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6287).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/SymbOS_graphic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SymbOS_graphic), CC0
- [recoil: `recoil.fu` line 6287](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6287)
