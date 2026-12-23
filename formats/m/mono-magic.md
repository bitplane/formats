---
id: mono-magic
name: "Mono Magic"
also_known_as: []
kinds: ["raster"]
extensions: ["mon"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Mono Magic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["monoMagic"]
opened_by: "open tool"
status: researched
needs: []
---

# Mono Magic

Pictures from Mono Magic, a paint program for the Commodore 64. They are black and white, 320×200 pixels.

## How to recognise it

Files are 8,194 bytes long and have no signature. The extension is `.mon`.

Names other tools give it: `Mono Magic :mon:`.

## Versions and variants

Only one kind is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: monoMagic](https://sembiance.com/fileFormatSamples/image/monoMagic/)

## Original software

- [Mono Magic](https://csdb.dk/release/?id=81802) on CSDb. The site does not allow automatic visits, so the link was not checked.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Two bytes with the address in memory come first, as in most Commodore 64 files. Then come 8,000 bytes of pixels, one bit each, in the usual order of the computer's bitmap screen: blocks of 8×8 pixels, eight bytes per block. 192 bytes at the end are not used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mono_Magic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mono_Magic), CC0
- [recoil: `recoil.fu` line 10699](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10699)
