---
id: duo
name: "DUO"
also_known_as: []
kinds: ["raster"]
extensions: ["du1", "du2", "duo"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Anders Eriksson"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DUO"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["duStar"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# DUO

DUO is a set of picture formats for Atari ST computers by Anders Eriksson. Each file holds two pictures larger than the normal screen, which are shown in turn so that their colours mix.

## How to recognise it

Files are exactly 113600 bytes long.

From [the AtariForumWiki page](https://web.archive.org/web/20191221202304/http://www.atari-wiki.com/index.php/DUO_file_format):

```
DUO    *.DU1 *.DUO (low resolution)
       *.DU2       (medium resolution)

Created by Anders Eriksson: http://ae.dhs.nu/
These are essentially 2 screens with over-scan interlaced together.

Low resolution files are 416x273 pixels:

16 words       palette
56784 bytes    screen 1
56784 bytes    screen 2
-----------
113600 bytes   total

Medium resolution files are 832x273 pixels:

4 words        palette
56784 bytes    screen 1
56784 bytes    screen 2
24 bytes       padding if present, otherwise total size is 113576 bytes
-----------
113600 bytes   total

Both screens use the same palette, but when viewed the human eye merges the two 
alternating images into one.
```

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.du1`, `.duo` | 416 by 273, 16 colours, 113,600 bytes | AtariForumWiki |
| `.du2` | 832 by 273, 4 colours, 113,600 or 113,576 bytes | AtariForumWiki |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: both kinds, blended; read only |
| abydosconvert | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: DUO file format](https://temlib.org/AtariForumWiki/index.php/DUO_file_format)

## Samples

- [dexvert samples: duStar](https://sembiance.com/fileFormatSamples/image/duStar/)

## Original software

None found. In December 2026 archive.org was searched for DUO and its author, whose [own site](http://ae.dhs.nu/) was looked at too. It lists his other programs but no drawing program for this format.

## Related formats

None recorded yet.

## Technical specification

See the layout at the top of this page. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DUO), CC0
- [dexvert: `src/format/image/duStar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/duStar.js)
- [recoil: `recoil.fu` line 13765](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13765)
- [AtariForumWiki: DUO](https://temlib.org/AtariForumWiki/index.php/DUO_file_format)
