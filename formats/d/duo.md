---
id: duo
name: "DUO"
also_known_as: []
kinds: ["raster"]
extensions: ["du1", "du2", "duo"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DUO"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["duStar"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# DUO

"DUO" is a set of similar graphics formats for the Atari computers with unknown origin. The original name, if anything, is unknown.

## How to recognise it

Files are exactly 113600 bytes long.

From [the AtariForumWiki page](https://web.archive.org/web/20191221202304/<http://www.atari-wiki.com/index.php/DUO_file_format):>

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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: two blended frames, low and medium screens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- <https://web.archive.org/web/20191221202304/http://www.atari-wiki.com/index.php/DUO_file_format>

## Samples

- [dexvert samples: duStar](https://sembiance.com/fileFormatSamples/image/duStar/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DUO), CC0
- [dexvert: `src/format/image/duStar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/duStar.js)
- [recoil: `recoil.fu` line 13765](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13765)
