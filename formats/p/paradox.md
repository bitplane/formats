---
id: paradox
name: "Paradox (graphics)"
also_known_as: []
kinds: ["raster"]
extensions: ["mcpp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Paradox (graphics)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mcpp"]
opened_by: "open tool"
status: researched
needs: []
---

# Paradox (graphics)

A picture made with Paradox, a graphics program for Atari 8-bit computers. It gets extra colours by combining two screens.

## How to recognise it

`.mcpp` files are exactly 8008 bytes long.

There is no signature; readers go by the extension and the size.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the one size; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Paradox v0.92](https://demozoo.org/productions/111562/)

## Samples

- [dexvert samples: mcpp](https://sembiance.com/fileFormatSamples/image/mcpp/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Two uncompressed Atari four-colour bitmaps of 4,000 bytes each, then eight colour bytes, four for each bitmap. RECOIL shows it as 320x200, taking lines from the two bitmaps in turn. See [RECOIL's `recoil.fu`, line 17460](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17460).

## Open questions and notes

- An earlier version of this page called it a vector format. RECOIL's decoder shows it is a bitmap.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Paradox_(graphics)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Paradox_(graphics)), CC0
- [recoil: `recoil.fu` line 17473](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17473)
