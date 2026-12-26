---
id: art-director
name: "Art Director"
also_known_as: []
kinds: ["raster"]
extensions: ["art"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Mirrorsoft"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Art Director"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artDirector"]
opened_by: "open tool"
status: researched
needs: []
---

# Art Director

Art Director is a graphics program for the Atari line of computers.

## How to recognise it

There is no signature. Files are always 32,512 bytes long. The extension `.art` is shared with many other formats.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: 32,512 bytes; plays the first of its palettes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: Art Director](https://temlib.org/AtariForumWiki/index.php/Art_Director_file_format)

## Samples

- [dexvert samples: artDirector](https://sembiance.com/fileFormatSamples/image/artDirector/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki. Numbers are 2 bytes, big-endian. The format is for the 16-colour low resolution only.

| Offset | Size | Content |
|---|---|---|
| 0 | 32,000 | the picture, as screen memory |
| 32,000 | 32 | 16 colours |
| 32,032 | 224 | 7 more sets of 16 colours, for animation |
| 32,256 | 8 | how long to show each set |
| 32,264 | 248 | unknown |

The wiki says that the picture should be shown with the first set whose time is not zero. RECOIL does something else: it takes the set whose number, below 8, is in the byte at 32,287.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Art_Director>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Art_Director), CC0
- [dexvert: `src/format/image/artDirector.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artDirector.js)
- [recoil: `recoil.fu` line 12992](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12992)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 46
- [Atari Forum Wiki: Art Director](https://temlib.org/AtariForumWiki/index.php/Art_Director_file_format)
- [Atarimania: Art Director](https://www.atarimania.com/games/atari-st-utilities-art-director-32877): published by Mirrorsoft in 1986
