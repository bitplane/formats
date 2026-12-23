---
id: giga-cad
name: "Giga Cad"
also_known_as: ["C64 GCD / MON hires"]
kinds: ["raster"]
extensions: ["gcd"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Giga Cad"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gigaCad"]
opened_by: "open tool"
status: researched
needs: []
---

# Giga Cad

Giga Cad is a graphics program for the Commodore 64.

## How to recognise it

Extension `.gcd`, also `.mon`. Files are 8,002 or 8,194 bytes long. There is no signature. [Generic CADD](../g/generic-cadd.md) also uses `.gcd`.

Names other tools give it: `Gigacad Hires :gcd:`.

## Versions and variants

Version 2.0 of the program is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: gigaCad](https://sembiance.com/fileFormatSamples/image/gigaCad/)

## Original software

- [Giga Cad 2.0](https://csdb.dk/release/?id=178950), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a 2-byte load address, then the plain Commodore 64 bitmap, 320 by 200 pixels, in blocks of 8 by 8. Two colours; they are not stored.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Giga_Cad>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Giga_Cad), CC0
- [recoil: `recoil.fu` line 10699](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10699)
