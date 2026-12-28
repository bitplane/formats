---
id: saracen-paint
name: "Saracen Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["sar"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Vincenzo Saraceno", "Idea"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Saracen Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sar"]
opened_by: "open tool"
status: researched
needs: []
---

# Saracen Paint

Saracen Paint is a raster graphics program for the Commodore 64. An image 160x200 and is divided into 4x8 cells and each cell can use 4 colors from the 16 color C64 palette.

## How to recognise it

Files start with `0x0078`

Names other tools give it: `Saracen Paint Image`, `Saracen Paint :sar:`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | reads files of 10,219 bytes; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: Saracen Paint loader](https://www.godot64.de/german/l_saracenp.htm): the parts of the file (in German)
- <https://commodore.software/downloads/download/43-hi-res-graphics-editors/11549-saracen-paint>
- <https://csdb.dk/release/?id=188199>

## Samples

- [dexvert samples: sar](https://sembiance.com/fileFormatSamples/image/sar/)

## Original software

- [Saracen Paint, with the manual](https://archive.org/details/saracenpaint) (Vincenzo Saraceno, Idea, 1991, Commodore 64): a disk image and the manual in several languages
- [Saracen Paint, another disk image](https://archive.org/details/d64_Saracen_Paint_1990_Idea_Software) (dated 1990 in its title)

None of them was opened for this page.

## Related formats

KoalaPainter: Saracen Paint can also use its files.

## Technical specification

160x200 in the C64's multicolour mode. Two address bytes come first. The first colour table is at 2, the background colour at 1010, the picture at 1026 and the second colour table at 9218. Nothing is compressed. From [RECOIL's `recoil.fu`, line 22583](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L22583).

The file is loaded to `$7800` to `$9FE7`; the C64 format list has the same places. Two bits are a pixel: 00 the background, 01 the high half of the byte in the first table, 10 its low half, 11 the second table. On disk the name has 16 characters and starts with `JWWK`, which looks like a pair of glasses in the character set with graphics. GoDot's page names Idea as the publisher.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=162038>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Saracen_Paint), CC0
- [dexvert: `src/format/image/sar.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sar.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 398
- <https://commodore.software/downloads/download/43-hi-res-graphics-editors/11549-saracen-paint>
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Saracen Paint loader](https://www.godot64.de/german/l_saracenp.htm)
- [Saracen Paint on archive.org](https://archive.org/details/saracenpaint): author and publisher
