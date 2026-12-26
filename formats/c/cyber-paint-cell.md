---
id: cyber-paint-cell
name: "Cyber Paint Cell"
also_known_as: []
kinds: ["raster"]
extensions: ["cel"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Jim Kent"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Cyber Paint Cell"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cyberPaintCel"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Cyber Paint Cell

Single pictures or parts of pictures from Cyber Paint, a program for drawn animation on the Atari ST by Jim Kent.

## How to recognise it

The files start `FF FF 00 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: header with size and palette, plain 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: Cyber Paint Cell](https://temlib.org/AtariForumWiki/index.php/Cyber_Paint_Cell_file_format)
- [Cyber Paint history](https://doudoroff.com/atari/cyberpaint.html)

## Samples

- [dexvert samples: cyberPaintCel](https://sembiance.com/fileFormatSamples/image/cyberPaintCel/)

## Original software

None recorded yet.

## Related formats

- [Cyber Paint Sequence](../c/cyber-paint-sequence.md): the animations of the same program

## Technical specification

From the Atari Forum Wiki. The header has 128 bytes and uses the high byte first. After the signature and the resolution come 16 colours and a name. At 58 and 60 are the width (up to 320) and the height (up to 200). The pixels start at 128. They are not packed, and have 4 bits each in the way of the Atari ST's screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Cyber_Paint_Cell>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Cyber_Paint_Cell), CC0
- [dexvert: `src/format/image/cyberPaintCel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cyberPaintCel.js)
- [recoil: `recoil.fu` line 13038](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13038)
