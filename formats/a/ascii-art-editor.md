---
id: ascii-art-editor
name: "Ascii-Art Editor"
also_known_as: []
kinds: ["text or character art"]
extensions: ["art"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Ascii-Art Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["asciiArtEditor"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Ascii-Art Editor

Ascii-Art Editor is a graphics program for the Atari line of home computers.

## How to recognise it

There is no signature. The file is text in the Atari's own character set, and its last byte is `9B`, the Atari's line end.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: text up to 64 by 24 characters, drawn with the computer's font |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAsciiArtEditor`
- [Ascii-Art Editor at atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ascii-Art%20Editor)

## Samples

- [dexvert samples: asciiArtEditor](https://sembiance.com/fileFormatSamples/image/asciiArtEditor/)
At [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ascii-Art%20Editor): [`DEBIL1.ART`](https://atarionline.pl/utils/2.%20Grafika/Ascii-Art%20Editor/DEBIL1.ART), [`PRODIGY.ART`](https://atarionline.pl/utils/2.%20Grafika/Ascii-Art%20Editor/PRODIGY.ART) and [`SIANO.ART`](https://atarionline.pl/utils/2.%20Grafika/Ascii-Art%20Editor/SIANO.ART)

## Original software

- [Ascii-Art Editor 1.0](https://atarionline.pl/utils/2.%20Grafika/Ascii-Art%20Editor/Ascii-Art%20Editor%201.0.xex), Atari 8-bit, at [atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Ascii-Art%20Editor)

## Related formats

- [ASCII Art](../a/ascii-art.md): the same idea in ordinary text files

## Technical specification

From RECOIL's source. Each byte is a character, and `9B` ends a line. RECOIL accepts up to 24 lines of up to 64 characters and draws them with the computer's built-in font.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ascii-Art_Editor), CC0
- [recoil: `recoil.fu` line 18719](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18719)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAsciiArtEditor`
