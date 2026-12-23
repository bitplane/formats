---
id: deskpic
name: "DeskPic"
also_known_as: []
kinds: ["raster"]
extensions: ["gfb"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "?1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DeskPic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gfb"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# DeskPic

DeskPic is a graphics program for the Atari line of computers.

## How to recognise it

`.gfb` files begin with ASCII "`GF25`".

Names other tools give it: `DeskPic bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header GF25, 2 to 256 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

### More links

- [DeskPic v1.05](http://www.atariuptodate.de/en/8058/khgkjhjk.php)
- [DeskPic_file_format](https://www.atari-forum.com/index.php/DeskPic_file_format)

## Samples

- [dexvert samples: gfb](https://sembiance.com/fileFormatSamples/image/gfb/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

```
The GFB image format:
-------------------
It is a format that I use for the program GemFrac had once developed.
The following data can be found in this image format:
   4 bytes identifier (GF25 in this version)
   4 bytes number of colors.
   4 bytes width of the screen
   4 bytes height of the screen
   4 bytes size of the buffer to be allocated for the screen
     n bytes of graphic data, where n = ((image width + 7) / 8) * image height * planes,
     which corresponds to the largest allocated buffer.
768 bytes color table => max. 256 colors.
```

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeskPic), CC0
- [recoil: `recoil.fu` line 13228](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13228)
