---
id: trzmiel
name: "Trzmiel"
also_known_as: []
kinds: ["raster"]
extensions: ["cpr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Mirage Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Trzmiel"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cpr"]
opened_by: "open tool"
status: researched
needs: []
---

# Trzmiel

Trzmiel is a graphics program for the Atari line of home computers. It was published by Mirage Software Ltd. in 1993. It is likely named after Jack Tramiel who founded Atari.

## How to recognise it

No signature. dexvert's notes say that all known files start with `02`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed one-colour screen |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: cpr](https://sembiance.com/fileFormatSamples/image/cpr/)

## Original software

- [Trzmiel 1.0](https://archive.org/details/a8b_Trzmiel_v1.0_1993_Mirage_pl), Mirage Software, 1993, Atari 8-bit, Polish, image of the floppy disk (133,136 bytes)

## Related formats

- [Koala MicroIllustrator](../k/koala-microillustrator.md): packed in the same way

## Technical specification

The first byte gives the way of packing. The rest is the screen, packed as in Koala MicroIllustrator, the Atari version of KoalaPainter. Unpacked it has 7680 bytes: 320x192 pixels in black and white. From [RECOIL's `recoil.fu`, line 16604](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16604).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Trzmiel>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Trzmiel), CC0
- [recoil: `recoil.fu` line 16604](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16604)
