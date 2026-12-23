---
id: eggpaint
name: "EggPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["trp"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "EggPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eggPaint"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# EggPaint

EggPaint (or Egg Paint) is a raster image format used on Atari Falcon computers. It is presumably associated with a program called EggPaint, but information about such a program is hard to find.

It is a simple uncompressed format with 16 bits/pixel (RGB 5-6-5 format), and an 8-byte header. It is very similar to [GodPaint](../g/godpaint.md) format, and to [Spooky Sprites](../s/spooky-sprites.md) TRP format.

## How to recognise it

Files begin with the signature "`TRUP`".

Some files are compressed with [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice), and begin with "`ICE!`".

Names other tools give it: `EggPaint bitmap`, `True Colour Picture bitmap`, `deark: eggpaint`, `Egg Paint :trup:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: headers TRUP and tru?, 16-bit true colour |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [AtariForumWiki: EggPaint file format](https://temlib.org/AtariForumWiki/index.php/EggPaint_file_format)

## Samples

- [chossupzip.zip](http://no-fragments.atari.org/no_fragments_04/archive/magazine/chosneck/chossupzip.zip)
- [escp072.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/escp072.zip)
- [hmmm_src.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/sources/hmmm_src.zip)
- <http://whatis.rest7.com/how-to-open-trp-file>
- [dexvert samples: eggPaint](https://sembiance.com/fileFormatSamples/image/eggPaint/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EggPaint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 236
- [dexvert: `src/format/image/eggPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eggPaint.js)
- [recoil: `recoil.fu` line 14808](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14808)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 135
