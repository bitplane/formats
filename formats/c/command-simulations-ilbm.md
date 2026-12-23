---
id: command-simulations-ilbm
name: "Command Simulations ILBM"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Command Simulations ILBM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["commandSimulationsGameGraphic"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Command Simulations ILBM

Command Simulations ILBM refers to an image file format used in at least two DOS video games by Command Simulations: Blitzkrieg at the Ardennes, and White Death.

## How to recognise it

File start with ASCII "`MROF`", and have "`MBLI`" at offset 8. All known files also have "`DHMB`" at offset 12.

Names other tools give it: `Command Simulations game graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: an ILBM with the bytes in the other order; deark turns it into an ordinary ILBM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [wuimg](https://codeberg.org/kaleido/wuimg)
- [deark](https://entropymine.com/deark/) (Converts to ILBM)

## Documentation

### More links

- [Blitzkrieg at the Ardennes](https://en.wikipedia.org/wiki/Blitzkrieg_at_the_Ardennes)
- [White Death (video game)](https://en.wikipedia.org/wiki/White_Death_%28video_game%29)
- [Blitzkrieg..., at Internet Archive](https://archive.org/details/msdos_Blitzkrieg_-_Battle_At_The_Ardennes_1990)
- [White Death, at Internet Archive](https://archive.org/details/WHITDETH)

## Samples

- [DiscMaster search](https://discmaster.textfiles.com/search?detection=MBLIDHMB)
- [dexvert samples: commandSimulationsGameGraphic](https://sembiance.com/fileFormatSamples/image/commandSimulationsGameGraphic/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The format is a [little-endian](https://fileformats.archiveteam.org/wiki/Endianness) variant of [ILBM](../i/ilbm.md). Not just the numbers, but also the [FourCC](https://fileformats.archiveteam.org/wiki/FourCC)s are reversed.

While this format, or something like it, could potentially have been independently invented multiple times, no other use of it has been found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Command_Simulations_ILBM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Command_Simulations_ILBM), CC0
- [wuimg: `src/lib/ilbm.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/ilbm.c)
