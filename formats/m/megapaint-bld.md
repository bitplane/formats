---
id: megapaint-bld
name: "MegaPaint BLD"
also_known_as: []
kinds: ["raster"]
extensions: ["bld"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: ["TommySoftware"]
first_released: "<=1990"
date_basis: "sourced"
registry_ids:
  just_solve: "MegaPaint BLD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bld", "megaPaintPattern"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# MegaPaint BLD

MegaPaint BLD is the main native raster graphics format of MegaPaint, a graphics editor developed by TommySoftware. There were editions of MegaPaint for Atari ST, MS-DOS, and Windows. Some were released as shareware. The best information about MegaPaint might be in German.

In addition to raster graphics, MegaPaint apparently has some sort of support for vector graphics.

## How to recognise it

Names other tools give it: `deark: bld`, `MegaPaint :bld:`, `MegaPaint Pattern`, `deark: megapaint_pat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain or packed one-colour block of any size |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [Rest7 Online Converter](http://whatis.rest7.com/how-to-open-bld-file)
- [deark](https://entropymine.com/deark/)
- [wuimg](https://codeberg.org/kaleido/wuimg)
- MegaPaint
  - <http://cd.textfiles.com/pslmonthly25/words/dos/gr_draw/megapnt.exe> - MegaPaint PC Version 1.10; English; shareware
  - [Weird Science Clip Art CD](https://archive.org/details/weird-science-clipart-cd) → UTILITY/PC/MEGAPANT/ - Another copy of PC v1.10
  - <http://cd.textfiles.com/crawlycrypt2/crm_demo/megapait/> - MegaPaint Professional Demo v3.00; Atari ST; German
  - <http://cd.textfiles.com/suzybatari1/picmanip/pic_m2r/mpntdemo/> - MegaPaint Professional Demo 4.00; Atari ST; English

## Documentation

### More links

- [German Wikipedia: TommySoftware](https://de.wikipedia.org/wiki/TommySoftware)
- [MegaPaint file format](https://temlib.org/AtariForumWiki/index.php/MegaPaint_file_format), from the Atari Forum Wiki

## Samples

- <http://cd.textfiles.com/pslmonthly25/words/dos/gr_draw/megapnt.exe> ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP)) → PICTURES/*.BLD
- <http://cd.textfiles.com/suzybatari1/picmanip/pic_m2r/mpntdemo/pictures/> → *.bld
- [dexvert samples: bld](https://sembiance.com/fileFormatSamples/image/bld/)
- [dexvert samples: megaPaintPattern](https://sembiance.com/fileFormatSamples/image/megaPaintPattern/)

## Original software

None recorded yet.

## Related formats

Other MegaPaint formats include:
- .PAT - MegaPaint pattern
- .VEK - MegaPaint vector format
- .LIB - MegaPaint symbols library
- .VLB - MegaPaint vector symbols library
- .FNT - MegaPaint font

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

BLD format:

| Offset | Type | Details |
|---|---|---|
| 0 | signed int16 [BE](https://fileformats.archiveteam.org/wiki/Endianness) | Code for the image width and compression scheme. Actual width is 1 + the absolute value of this field. If negative, image is compressed. |
| 2 | signed(?) int16 BE | Code for the image height. Actual height is 1 + the value of this field. |
| 4 | bytes | The pixel data. After decompression if necessary (see below), the format is 1 bit/pixel, white-is-zero. Rows are padded to the next byte boundary. |

#### Decompression algorithm

Read the next byte, follow the instructions below, repeat.

| Code byte (N) | Instructions |
|---|---|
| N=0 or N=255 | Read the next byte (C). Emit C+1 bytes of value N. |
| Any other | Emit 1 byte of value N. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MegaPaint_BLD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MegaPaint_BLD), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 98
- [dexvert: `src/format/image/bld.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bld.js)
- [recoil: `recoil.fu` line 12485](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12485)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 271
