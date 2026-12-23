---
id: larka-edytor-obiekt
name: "Larka Edytor Obiekt"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["leo"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Larka Edytor Obiekt"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["leo"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Larka Edytor Obiekt

A set of tiles from Larka Edytor Obiekt, a graphics program for the Atari 8-bit computers.

## How to recognise it

By the extension and the exact size of 2,580 bytes. RECOIL checks for no signature.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 2,580 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document was found. The layout comes from [RECOIL's source](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18557).

## Samples

- [dexvert samples: leo](https://sembiance.com/fileFormatSamples/image/leo/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL. The picture is 32 × 8 characters, 256 × 64 pixels:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2,048 | two character sets, used on alternate rows |
| 2,048 | 512 | character numbers, stored in an interleaved order |
| 2,560 | 5 | Atari colour registers |
| 2,565 | 15 | colours as red, green and blue; RECOIL ignores them |

## Open questions and notes

- No date or author was found in the ArchiveTeam wiki, dexvert or RECOIL.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Larka_Edytor_Obiekt), CC0
- [recoil: `recoil.fu` line 18557](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18557)
