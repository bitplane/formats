---
id: atarigraphics
name: "AtariGraphics"
also_known_as: []
kinds: ["raster"]
extensions: ["mic"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Atari", "Steve Gibson"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "AtariGraphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# AtariGraphics

Pictures from AtariGraphics, a drawing program by Steve Gibson that Atari sold on a cartridge with its CX75 light pen.

## How to recognise it

There is no signature. RECOIL's author found that the program's files have 15,872 bytes and no fixed extension, and chose `.mic` for them. The wiki gives 7,680 or 7,684 bytes, which are the sizes of ordinary `.mic` pictures.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [AtariProtos: AtariGraphics](https://www.atariprotos.com/8bit/software/atarigraphics/atarigraphics.htm), about the program
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMic`

## Samples

- [dexvert samples: apStar](https://sembiance.com/fileFormatSamples/image/apStar/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Content |
|---|---|---|
| 0 | 7,680 | the picture: 160 × 192 pixels in 4 colours, two bits per pixel |
| 7,680 | 4 | colours |
| 7,684 | 508 | unused |
| 8,192 | 7,680 | a copy with its bits turned round, in which patterns are plain areas; the program uses it to fill areas again |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Atari 8-bit FAQ](https://www.atarimania.com/machines/atari-400-800-xl-xe/faq/60) (the program came out with the CX75 light pen in January 1984); [AtariProtos](https://www.atariprotos.com/8bit/software/atarigraphics/atarigraphics.htm) gives 1983
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AtariGraphics), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMic`
- [AtariProtos: AtariGraphics](https://www.atariprotos.com/8bit/software/atarigraphics/atarigraphics.htm)
- [Atari 8-bit FAQ](https://www.atarimania.com/machines/atari-400-800-xl-xe/faq/60)
