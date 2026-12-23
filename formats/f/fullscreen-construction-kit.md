---
id: fullscreen-construction-kit
name: "Fullscreen Construction Kit"
also_known_as: []
kinds: ["animation"]
extensions: ["kid"]
mime_types: []
platforms: ["Atari ST/STE"]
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

## Documentation

None found yet.

## Samples

- [dexvert samples: kid](https://sembiance.com/fileFormatSamples/image/kid/)

## Original software

- [Fullscreen Construction Kit 2.0](https://demozoo.org/productions/95910/), Atari ST; also [here](http://www.pouet.net/prod.php?which=21162)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: `KD`, a palette of 16 colours (32 bytes), then the pixels from offset 34, in 4 bitplanes and 230 bytes per line. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Fullscreen_Construction_Kit>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Fullscreen_Construction_Kit), CC0
- [recoil: `recoil.fu` line 13062](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13062)
