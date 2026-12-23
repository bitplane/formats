---
id: gifexe
name: "GIFEXE"
also_known_as: []
kinds: ["raster"]
extensions: ["exe"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "GIFEXE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gifexe"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# GIFEXE

GIFEXE is a DOS utility that converts a [GIF](../g/gif.md) image file to an [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE) file that, when executed, displays the image. It was developed by Steve Enns, Dan Magosse, and Synergrafix Consulting.

Later versions also have a feature to make a slideshow, from multiple GIF files.

## How to recognise it

Files made by v1.0, v1.2, or v2.0 end with ASCII "`GIFEXE`".

Files made by v3.0-4.5 end with these 8 bytes: ASCII "`GIFEXE3`", then byte `0x00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| any GIF reader after extraction | unpacks the pictures inside: "the overlay segment contains the original GIF file" |
| dosEXEScreenshot (run by dexvert, dos) | another old program |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [GIFEXE v1.0](http://cd.textfiles.com/swextrav1993/disk1/grprogs/gifexe.zip)
- [GIFEXE v1.2](http://cd.textfiles.com/640swstudio/GRAPHICS/GIFEXE12.ZIP)
- [GIFEXE v2.0](http://cd.textfiles.com/swextrav1993/disk1/grprogs/gifexe20.zip)
- [GIFEXE v3.0](http://cd.textfiles.com/swextrav1993/disk1/grprogs/gifexe30.zip)
- GIFEXE v3.1: <https://discmaster.textfiles.com/browse/30666/NN_1992_19.iso/spool/alt/graphics/pixutils/2039/gifexe31.zip>
- GIFEXE v3.2: [Hot Sound & Vision](https://archive.org/details/unica-hot-sound-and-vision) →  hotsv/gif/progs/gifexe32.zip
- GIFEXE v4.1 [variant 1993-06-09]: [Pain Cave BBS](https://archive.org/details/pain_cave_bbs_compilation) → pain_cave_bbs/Bbsback/8/GIFEXE41.ZIP
- [GIFEXE v4.1 [variant 1993-06-12]](http://cd.textfiles.com/simtel/simtel20/MSDOS/GIF/GIFEXE41.ZIP)
- [GIFEXE v4.1 [variant 1993-07-20]](http://cd.textfiles.com/graphics16000/WIN3X/GIF/GIFEXE/GIFEXE41.ZIP)
- [GIFEXE v4.4](http://cd.textfiles.com/simtel/simtel0595/DISC1/GIF/GIFEXE44.ZIP)
- [GIFEXE v4.5](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GIF/GIFEXE45.ZIP)

## Documentation

None found yet.

## Samples

- [moon1a.zip](http://cd.textfiles.com/cream04/screen/moon1a.zip) → MOON1.EXE
- [TACT538.ZIP](http://cd.textfiles.com/pdos9606/GAMES/STRATEGY/TACT538.ZIP) → VTITLE.EXE
- [FR_VRBS2.ZIP](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/LANGTUTR/FR_VRBS2.ZIP) → EIFFEL.EXE
- [dexvert samples: gifexe](https://sembiance.com/fileFormatSamples/image/gifexe/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The viewer part of a GIFEXE EXE file is compressed with [LZEXE](https://fileformats.archiveteam.org/wiki/LZEXE). The overlay segment (refer to [MS-DOS EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE)) contains the original GIF file, followed by a trailer.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GIFEXE>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GIFEXE), CC0
- [dexvert: `src/format/image/gifexe.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gifexe.js)
