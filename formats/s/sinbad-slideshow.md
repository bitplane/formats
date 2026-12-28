---
id: sinbad-slideshow
name: "Sinbad Slideshow"
also_known_as: []
kinds: ["raster"]
extensions: ["ssb"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "?1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Sinbad Slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ssb"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Sinbad Slideshow

Sinbad Slideshow is a graphics program for the Atari ST.

## How to recognise it

Files are exactly 32768 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c), a set of picture readers for the Amiga, reads it too. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c): the same layout as in RECOIL, with which it was compared.

## Samples

- [dexvert samples: ssb](https://sembiance.com/fileFormatSamples/image/ssb/)

## Original software

Not found. archive.org was searched, titles and full text, without a result. The list of the [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) has only two games with Sinbad in their names.

## Related formats

- [DEGAS](../d/degas-image.md): the same screen layout with a header

## Technical specification

From [RECOIL's `recoil.fu`, line 12997](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12997).

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32,000 | a copy of the Atari ST's screen memory: 320 × 200 pixels in 16 colours |
| 32,000 | 32 | 16 colours of 2 bytes, big-endian: `0000 0RRR 0GGG 0BBB` |
| 32,032 | 736 | not used, meaning not known |

Each row takes 160 bytes. Every 16 pixels take four 2-byte words, one for each bit of the colour number, the lowest bit first.

## Open questions and notes

- The program is not in the Atari Forum wiki's list of picture formats.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sinbad_Slideshow), CC0
- [recoil: `recoil.fu` line 12997](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12997)
- <https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats>
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c)
