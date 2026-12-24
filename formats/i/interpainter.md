---
id: interpainter
name: "InterPainter"
also_known_as: ["ING 15"]
kinds: ["raster"]
extensions: ["inp", "ins", "ing"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "InterPainter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["interPainter", "ing"]
opened_by: "open tool"
status: researched
needs: []
---

# InterPainter

InterPainter is a graphics program for the Atari line of computers.

## How to recognise it

`.ins` files are compressed `.inp` files.

`.inp` files are usually 16004 bytes long, but not always.

## Versions and variants

| Extension | Kind | Source |
|---|---|---|
| `.inp` | plain | RECOIL |
| `.ins` | packed | RECOIL |

### ING 15

ING 15 (`.ing`) is a format for Atari computers with an unknown origin. RECOIL reads it with the same code as `.inp`. Its files are 16,052 bytes long, says dexvert.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: interPainter](https://sembiance.com/fileFormatSamples/image/interPainter/)
- [dexvert samples: ing](https://sembiance.com/fileFormatSamples/image/ing/)

## Original software

- [InterPainter 1.1](http://gury.atari8.info/software/1523.php), Atari 8-bit

## Related formats

- [Wilcom INP](../w/wilcom-esd-inp-embroidery.md): an embroidery design with the same ending

## Technical specification

From RECOIL: two pictures of 8,000 bytes each, shown in turn, with 40 bytes for each of 200 lines and 4 colours. The colours are at offset 16,000.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/InterPainter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/InterPainter), CC0
- [recoil: `recoil.fu` line 17493](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17493)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ING_15), CC0
