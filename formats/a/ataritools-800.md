---
id: ataritools-800
name: "AtariTools-800"
also_known_as: ["AGP"]
kinds: ["raster"]
extensions: ["agp", "acs", "pla", "4pl", "mis", "4pm", "4mi"]
mime_types: []
platforms: ["Atari 8-bit", "Windows"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AtariTools-800"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariTools800"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# AtariTools-800

Screens, letters and moving figures for Atari 8-bit computers, made with AtariTools-800, a set of editors for Windows.

## How to recognise it

There is no signature. Every kind has a fixed size, given below.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.agp` | not found | Screen, 7,690 bytes | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.acs` | not found | Letters, 1,028 bytes | as above |
| `.pla` | not found | One figure 8 pixels wide ("player"), 241 bytes | as above |
| `.4pl` | not found | Four players, 964 bytes | as above |
| `.mis` | not found | One figure 2 pixels wide ("missile"), 61 or 241 bytes | as above |
| `.4pm` | not found | Four players and four missiles, 1,204 bytes | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: seven kinds of screen, font, player and missile file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAgp` and others

### More links

- [AtariTools-800 Homepage](https://ataritools.fr.gd/ATARITOOLS_800--k1-8_BIT-k2-.htm)

## Samples

- [dexvert samples: atariTools800](https://sembiance.com/fileFormatSamples/image/atariTools800/)

## Original software

- [AtariTools-800](https://ataritools.fr.gd/ATARITOOLS_800--k1-8_BIT-k2-.htm), for Windows, still kept up by its author; the page says it comes with samples

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. All files start with their colours, and data follows without packing.

- `.agp`: the number of the screen mode (8, 9, 10, 11 or 15), 9 colours, then 192 rows of 40 bytes
- `.acs`: 4 colours, then 128 letters of 8 bytes, two bits per pixel
- `.pla`: one colour, then 240 rows of one byte

## Open questions and notes

- The wiki gives 7,690 bytes for `.acs` too, but RECOIL accepts only 1,028.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AtariTools-800), CC0
- [recoil: `recoil.fu` line 18221](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18221)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [AtariTools-800](https://ataritools.fr.gd/ATARITOOLS_800--k1-8_BIT-k2-.htm)
