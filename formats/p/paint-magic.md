---
id: paint-magic
name: "Paint Magic"
also_known_as: []
kinds: ["raster"]
extensions: ["pmg"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Mark Riley"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Paint Magic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pmg"]
opened_by: "open tool"
status: researched
needs: []
---

# Paint Magic

A multicolour picture saved by Paint Magic, a joystick-driven paint program for the Commodore 64 by Mark Riley.

## How to recognise it

Names other tools give it: `Paint Magic :pmg:`.

There is no signature. Readers look for a file of exactly 9,332 bytes.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| wuimg | reads the 9,332-byte file; no writing |
| RECOIL | reads the 9,332-byte file; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout with the display program
- [GoDot: Paint Magic loader](https://www.godot64.de/german/l_pmagic.htm): the parts of the file (in German)

### More links

- [Paint Magic](https://commodore.software/downloads/download/43-hi-res-graphics-editors/11542-paint-magic)
- [Paint Magic Review](http://www.mycommodore64.com/2011/07/22/the-magic-in-paint-magic/)

## Samples

- [dexvert samples: pmg](https://sembiance.com/fileFormatSamples/image/pmg/)

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md): same screen mode, with a full colour table

## Technical specification

An uncompressed memory dump, shown at 160x200 in 16 colours. The 8,000-byte bitmap is at offset 0x74, the background colour at 0x1FB4 and the cell colours at 0x2074. Unlike [KoalaPainter](../k/koalapainter.md) there is no colour table: one byte at 0x1FB7 gives the third colour for the whole picture.

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `8E 3F` |
| 2 | `$3F8E` | a program of 114 bytes that shows the picture |
| 116 | `$4000` | bitmap, 8,000 bytes |
| 8,116 | `$5F40` | background colour |
| 8,119 | `$5F43` | the one colour that stands for the whole colour memory |
| 8,120 | `$5F44` | border colour |
| 8,308 | `$6000` | screen colours, 1,000 bytes |

A file has 9,332 bytes, or 37 blocks on disk. GoDot's page counts from `$4000` and calls the first 114 bytes a header with which the picture starts by itself. Two bits are a pixel: 00 the background, 01 the high half of the screen colour, 10 its low half, 11 the one colour. So only two colours can be chosen freely in each square.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Paint_Magic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Paint_Magic), CC0
- [dexvert: `src/format/image/pmg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pmg.js)
- [recoil: `recoil.fu` line 10835](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10835)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 320
- [wuimg: `src/lib/c64.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/c64.c#L383)
- [My Commodore 64: the "magic" in Paint Magic](http://www.mycommodore64.com/2011/07/22/the-magic-in-paint-magic/)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Paint Magic loader](https://www.godot64.de/german/l_pmagic.htm)
- [Paint Magic](https://commodore.software/downloads/download/43-hi-res-graphics-editors/11542-paint-magic)
