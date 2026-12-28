---
id: graphics-processor
name: "Graphics Processor"
also_known_as: []
kinds: ["raster"]
extensions: ["pg1", "pg2", "pg3"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "~1986"
date_basis: "estimate: without a source"
registry_ids:
  just_solve: "Graphics Processor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicsProcessor"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Graphics Processor

Graphics Processor is a paint program for the Atari ST, with one format for each of the computer's screen modes.

## How to recognise it

The first byte is 0 and the second gives the kind: 0 to 2 for plain files, which are exactly 32,331 bytes long, and 10 to 12 for packed ones.

`.pg1` and `.pg2` are also used by [Paintworks](../p/paintworks.md), whose files have `ANvisionA` at offset 54.

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.pg1` | 320 by 200, 16 colours | RECOIL |
| `.pg2` | 640 by 200, 4 colours | RECOIL |
| `.pg3` | 640 by 400, 2 colours | RECOIL |

Each can be plain or packed.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c), a set of picture readers for the Amiga, reads it too. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c): the same layout as in RECOIL, with which it was compared.

## Samples

- [dexvert samples: graphicsProcessor](https://sembiance.com/fileFormatSamples/image/graphicsProcessor/)

## Original software

Not found. archive.org and the web were searched on 28 December 2026; lists of Atari programs have a Graphics Processor 3.0 of 1989, without a file.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | kind: 0 = 320 × 200 with 16 colours, 1 = 640 × 200 with 4, 2 = 640 × 400 in black and white; 10, 11 and 12 are the same, packed |
| 2 | 32 | 16 colours of 2 bytes, big-endian: `0000 0RRR 0GGG 0BBB` |
| 34 | 297 or 299 | not used by RECOIL, meaning not known |
| 331 | 32,000 | pixels of a plain file, a copy of the screen memory |
| 333 | | packed pixels |

The kind comes from the second byte, not from the extension.

Packed pixels are pairs of a count and a small piece of screen memory: one byte for the count, then 4 bytes in kind 10, 2 in kind 11 or 1 in kind 12. The piece is written as many times as the count says; a count of 0 isn't allowed. This goes on until the 32,000 bytes of the screen are full, in the normal order of the screen memory.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graphics_Processor), CC0
- [dexvert: `src/format/image/graphicsProcessor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/graphicsProcessor.js)
- [recoil: `recoil.fu` line 13137](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13137)
- [The Atari ST screen decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/stscreen/decode.c)
