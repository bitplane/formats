---
id: blazing-paddles
name: "Blazing Paddles"
also_known_as: []
kinds: ["raster"]
extensions: ["pi", "wnd"]
mime_types: []
platforms: ["Commodore 64", "Atari 8-bit"]
developers: ["Michael Darooge", "Baudville"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Blazing Paddles"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["blazingPaddles", "blazingPaddlesWindow"]
opened_by: "open tool"
status: researched
needs: []
---

# Blazing Paddles

Blazing Paddles is a graphics program for the Commodore 64 computer system. It was developed by Michael Darooge and was published in 1984 by Baudville.

## How to recognise it

There is no signature. Pictures from the Commodore 64 (`.pi`) have 10,240 or 10,242 bytes. Windows, which are parts of a picture, have 3,072 bytes on the Atari and the extension `.wnd`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.pi`, Commodore 64 | 1984 | A full picture of 160 × 200 pixels with many colours | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.wnd`, Atari 8-bit | not found | A part of a picture with 4 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: C64 pictures of 10,242 bytes and Atari 8-bit windows of 3,072 bytes |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout on the Commodore 64
- [GoDot: Blazing Paddles loader](https://www.godot64.de/german/l_blpad.htm): the parts of the Commodore 64 file (in German)

### More links

- [C64 Blazing Paddles Manual](https://archive.org/details/BlazingPaddles/page/n27/mode/2up)

## Samples

- [dexvert samples: blazingPaddles](https://sembiance.com/fileFormatSamples/image/blazingPaddles/)
- [dexvert samples: blazingPaddlesWindow](https://sembiance.com/fileFormatSamples/image/blazingPaddlesWindow/)
- [dexvert samples: blazingPaddlesFont](https://sembiance.com/fileFormatSamples/font/blazingPaddlesFont/)

## Original software

- [Blazing Paddles for the Commodore 64](https://archive.org/details/d64_Blazing_Paddles_1984_Baudville), Baudville, 1984
- [Blazing Paddles for Atari computers](https://archive.org/details/a8b_Blazing_Paddles_1986_Baudville_US), Baudville, 1986, American edition
- [Blazing Paddles for the Apple II](https://archive.org/details/3d0g_058a_Blazing_Paddles), a disk of the program for a third machine

None of them was opened for this page.

## Related formats

- [Koala](../k/koalapainter.md): the same kind of Commodore 64 picture in another order

## Technical specification

From RECOIL's source. The `.pi` file has a load address (2 bytes), then the pixels, 2 bits each, 8,000 bytes. The background colour is at offset 8,066 (`1F82`), two colours for each square at 8,194 (`2002`), and a third at 9,218 (`2402`).

The `.wnd` file has the width in pixels less one, then the height in lines, one byte each. The pixels follow, 2 bits each. The colours are not stored; RECOIL uses the program's usual ones.

The C64 format list and GoDot's page have the same layout for the Commodore 64 file. It is loaded to `$A000` to `$C7FF`, its name on disk starts with `PI.`, and it takes 41 blocks. Nothing is packed. Except for the load address and the place of the background colour it is the same as the file of [Wigmore Artist 64](../w/wigmore-artist-64.md).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Blazing_Paddles>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Blazing_Paddles), CC0
- [dexvert: `src/format/image/blazingPaddles.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/blazingPaddles.js)
- [recoil: `recoil.fu` line 10789](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10789)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 72
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBpl`, `DecodeWnd`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Blazing Paddles loader](https://www.godot64.de/german/l_blpad.htm)
- [C64 Blazing Paddles Manual](https://archive.org/details/BlazingPaddles/page/n27/mode/2up)
