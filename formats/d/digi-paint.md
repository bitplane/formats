---
id: digi-paint
name: "Digi Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["ap3", "apv", "dgi", "dgp", "ilc", "esc", "pzm"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Volker Eloesser"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Digi Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["digiPaint"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Digi Paint

Digi Paint is a paint program for Atari 8-bit computers by Volker Eloesser. Its pictures mix two screens, one for brightness and one for colour, to show many shades.

## How to recognise it

No signature. Files are exactly 15,360 or 15,362 bytes long, or 15,872 for some `.ap3` files. Several extensions are used for the same layout.

## Versions and variants

| Size | Difference | Source |
|---|---|---|
| 15,360 bytes | two frames of 7,680 bytes | RECOIL |
| 15,362 bytes | the same with two more bytes at the end | RECOIL |
| 15,872 bytes | 512 bytes between the frames | RECOIL |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: brightness and hue frames blended; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariOnline: Digi Paint](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Digi%20Paint#Digi%20Paint)

## Samples

- [dexvert samples: digiPaint](https://sembiance.com/fileFormatSamples/image/digiPaint/)

## Original software

- Digi Paint 1.0 (German), on [AtariOnline](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Digi%20Paint#Digi%20Paint)

## Related formats

- [NewTek DigiPaint data](../n/newtek-digipaint-data.md): from an Amiga program with the same name

## Technical specification

Uncompressed, no palette. Two frames, one after the other: one in graphics mode 9 (16 brightness levels) and one in mode 11 (hues). Each has 192 lines of 40 bytes. Brightness and hue alternate from line to line on two screens, and the screens are shown in turn so that they blend together.

## Open questions and notes

The ArchiveTeam wiki says the program was published by NewTek in 1987. NewTek's Digi-Paint is an Amiga program; the Atari 8-bit one that these files belong to is credited to Volker Eloesser by AtariOnline, which dates it only "199x".

- The endings `.esc` and `.pzm` belong to a program called EscalPaint, by [Konvertor's list](https://www.logipole.com/formats-g-en.htm). [FAIL](https://aminet.net/package/gfx/conv/fail2png-mos), a converter, treats its pictures and those of Digi Paint as one format of 80 x 192 dots.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Digi_Paint), CC0
- [recoil: `recoil.fu` line 17719](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17719)
- Date and author: [AtariOnline](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Digi%20Paint#Digi%20Paint) ("199x")
- [FAIL, the readme of version 1.3.0](https://aminet.net/package/gfx/conv/fail2png-mos)
