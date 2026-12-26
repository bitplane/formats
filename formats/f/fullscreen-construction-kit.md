---
id: fullscreen-construction-kit
name: "Fullscreen Construction Kit"
also_known_as: []
kinds: ["raster"]
extensions: ["kid"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Fullscreen Construction Kit"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kid"]
opened_by: "open tool"
status: researched
needs: []
---

# Fullscreen Construction Kit

Fullscreen Construction Kit is a program for the Atari ST that shows pictures larger than the normal screen, without the usual border. A picture is 448 by 274 pixels in 16 colours.

## How to recognise it

`.kid` files are exactly 63054 bytes long and begin with ASCII "`KD`".

Names other tools give it: `Fullscreen Construction Kit`.

## Versions and variants

Version 2.0 of the program is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c), a set of picture readers for the Amiga, reads it too. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c): the same layout as in RECOIL, with which it was compared.

## Samples

- [dexvert samples: kid](https://sembiance.com/fileFormatSamples/image/kid/)

## Original software

- [Fullscreen Construction Kit 2.0](https://demozoo.org/productions/95910/), Atari ST; also [here](http://www.pouet.net/prod.php?which=21162)

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Nothing is packed.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `KD` |
| 2 | 32 | 16 colours of 2 bytes, big-endian: `0000 0RRR 0GGG 0BBB` |
| 34 | 63,020 | 274 rows of 230 bytes |

As on the ordinary screen, every 16 pixels take four 2-byte words, one for each bit of the colour number, the lowest bit first. Only the first 224 bytes of a row, 448 pixels, are shown; the other 6 are skipped.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fullscreen_Construction_Kit>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fullscreen_Construction_Kit), CC0
- [recoil: `recoil.fu` line 13062](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13062)
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c)
