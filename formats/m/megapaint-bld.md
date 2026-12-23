---
id: megapaint-bld
name: "MegaPaint BLD"
also_known_as: []
kinds: ["raster"]
extensions: ["bld"]
mime_types: []
platforms: ["Atari ST", "MS-DOS", "Windows"]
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
status: researched
needs: []
---

# MegaPaint BLD

Black-and-white pictures from MegaPaint, a paint program by the German company TommySoftware. It was made for the Atari ST and later for DOS and Windows. This page also covers its pattern files (`.pat`).

## How to recognise it

`.bld` files have no signature. `.pat` files begin with the byte `07` and `PAT `.

Names other tools give it: `deark: bld`, `MegaPaint :bld:`, `MegaPaint Pattern`, `deark: megapaint_pat`.

## Versions and variants

One layout is known, plain or packed. No date for each version was found.

## What opens it

| Program | What it does |
|---|---|
| [deark](https://entropymine.com/deark/) | decodes pictures, patterns and symbol libraries (`.lib`); the last two are partly guesswork, its author says |
| RECOIL | decodes pictures |
| wuimg | decodes pictures |
| Farbfeld Utilities, Konvertor, XnView | named in format lists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MegaPaint file format](https://temlib.org/AtariForumWiki/index.php/MegaPaint_file_format), Atari Forum Wiki
- [TommySoftware on German Wikipedia](https://de.wikipedia.org/wiki/TommySoftware)

## Samples

- <http://cd.textfiles.com/pslmonthly25/words/dos/gr_draw/megapnt.exe> ([Self-extracting ZIP](https://fileformats.archiveteam.org/wiki/Self-extracting_ZIP)) → PICTURES/*.BLD
- <http://cd.textfiles.com/suzybatari1/picmanip/pic_m2r/mpntdemo/pictures/> → *.bld
- [dexvert samples: bld](https://sembiance.com/fileFormatSamples/image/bld/)
- [dexvert samples: megaPaintPattern](https://sembiance.com/fileFormatSamples/image/megaPaintPattern/)

## Original software

- [MegaPaint PC 1.10](http://cd.textfiles.com/pslmonthly25/words/dos/gr_draw/megapnt.exe) for DOS, shareware, with sample pictures
- [MegaPaint Professional demo 3.00](http://cd.textfiles.com/crawlycrypt2/crm_demo/megapait/) for the Atari ST, in German
- [MegaPaint Professional demo 4.00](http://cd.textfiles.com/suzybatari1/picmanip/pic_m2r/mpntdemo/) for the Atari ST, in English

Whether the demos can save was not checked.

## Related formats

- [MegaPaint vector](../m/megapaint-vector.md): the program's drawings
- `.pat` patterns, `.lib` symbols, `.vlb` vector symbols, `.fnt` fonts: all begin with the byte `07` and three letters that match the extension
- [MegaPaint bitmap (Amiga)](../m/megapaint-bitmap-amiga.md): from an Amiga program with the same name

## Technical specification

Big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width minus 1. If the number is negative, the picture is packed |
| 2 | 2 | height minus 1 |
| 4 | | pixels, one bit each; 1 is black. Every row is filled up to a whole byte |

To unpack: `00` or `FF` is followed by a count, and stands for that byte count + 1 times. Every other byte stands for itself. The largest picture is 1440×1856, says the Atari Forum Wiki.

A `.pat` file has an 8-byte header and then 32 patterns of 32×32 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MegaPaint_BLD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MegaPaint_BLD), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 98
- [dexvert: `src/format/image/bld.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bld.js)
- [recoil: `recoil.fu` line 12485](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12485)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 271
- <https://temlib.org/AtariForumWiki/index.php/MegaPaint_file_format>
- [deark: `modules/megapaint.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/megapaint.c)
