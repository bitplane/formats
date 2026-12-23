---
id: thedraw-save-file
name: "TheDraw Save File"
also_known_as: []
kinds: ["text or character art"]
extensions: ["td", "tdl"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "TheDraw Save File"
  pronom: []
  wikidata: ["Q27979270", "Q27979274"]
  loc: []
  dexvert: ["theDraw"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# TheDraw Save File

TheDraw Save File (.TD; also known as TheDraw format, TheDraw Data File, or TheDraw Setup Save) is a layered character graphics format native to TheDraw, a character graphics editor for MS-DOS. There is also a TheDraw Library (.TDL) format, which apparently stores multiple .TD files.

TD format was introduced in version 3.00. TDL format was introduced in version 4.60.

See [ANSI Art](../a/ansi-art.md) for more about this style of character graphics.

Other native TheDraw formats:
- [TheDraw font](https://fileformats.archiveteam.org/wiki/TheDraw_font)
- [TheDraw COM File](../t/thedraw-com-file.md)

## How to recognise it

TD files apparently begin with `0x15`, followed by "`TheDraw Save File`".

TDL files apparently begin with `0x18`, followed by "`TheDraw Library File`".

Names other tools give it: `TheDraw design`.

## Versions and variants

| File | Since | Start of the file |
|---|---|---|
| `.td` | TheDraw 3.00 | `TheDraw Save File`, then `3.` or `4.` at 24 |
| `.tdl` | TheDraw 4.60 | `TheDraw Library File` |

From the wiki and TrID.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- TheDraw (Versions before 3.00 don't support TD format, but are listed here for reference.)
  - [thedraw.arc](http://cd.textfiles.com/bthevhell/400/307/thedraw.arc) - v1.01
  - [tdraw210.zip](http://cd.textfiles.com/originalsw/16/tdraw210.zip) - v2.10
  - [RBBS in a Box, vol 1 no 2](https://archive.org/details/RbbsInABoxVol1No2_640) → 016z/tdraw30.zip - v3.00
  - [tdraw310.lzh](http://cd.textfiles.com/hof91/graphic3/tdraw310.lzh) - v3.10
  - [tdraw320.lzh](http://cd.textfiles.com/hof91/open/tdraw320.lzh) - v3.20
  - [tdraw330.zip](http://cd.textfiles.com/gigabytesw/005b/tdraw330.zip) - v3.30
  - [tdraw401.zip](http://cd.textfiles.com/phoenix2/20a/tdraw401.zip) - v4.01
  - [TDRAW430.ZIP](http://cd.textfiles.com/megarom2/UTILITY/SCREEN/TDRAW430.ZIP) - v4.30
  - [TDRAW451.ZIP](http://cd.textfiles.com/nightowl/nopv07/026A/TDRAW451.ZIP) - v4.51
  - [TDRAW463.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/SCREEN/TDRAW463.ZIP) - v4.63
  - There is a widely-distributed file ([tdraw500.zip](http://cd.textfiles.com/californiacollect/his029/tdraw500.zip)) that claims to be TheDraw v5.00, but it appears to be a hacked copy of v4.01 or v4.30.

## Documentation

### More links

- [TheDraw](https://en.wikipedia.org/wiki/TheDraw)

## Samples

- [TDRAW463.ZIP](http://cd.textfiles.com/simtel/simtel9703/disk1/DISC1/SCREEN/TDRAW463.ZIP) → DEMO.TD, SHADING.TD
- [dexvert samples: theDraw](https://sembiance.com/fileFormatSamples/image/theDraw/)

## Original software

None recorded yet.

## Related formats

- [TheDraw COM File](../t/thedraw-com-file.md)
- [TheDraw Pascal screen image](../t/thedraw-pascal-screen-image.md)
- [ANSI art](../a/ansi-art.md): the same kind of picture

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TheDraw_Save_File>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TheDraw_Save_File), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
