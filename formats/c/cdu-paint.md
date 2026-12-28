---
id: cdu-paint
name: "CDU-Paint"
also_known_as: ["CDU"]
kinds: ["raster"]
extensions: ["cdu"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "CDU-Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cdu"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# CDU-Paint

CDU-Paint is a graphics program for the Commodore 64.

## How to recognise it

There is no signature. The file has exactly 10,277 bytes. The extension is `.cdu`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: plain multicolour bitmap |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeC64Multicolor`

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: CDU Paint loader](https://www.godot64.de/german/l_cdupnt.htm): the parts of the file (in German)

### More links

- [CDU-Paint](https://csdb.dk/release/?id=50245) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: cdu](https://sembiance.com/fileFormatSamples/image/cdu/)

## Original software

No copy was found. The Internet Archive has several discs of the magazine Commodore Disk User of 1989, such as [volume 2, number 3](https://archive.org/details/Commodore_Disk_User_Vol.2_3_1989_-_Side_A), but no item is named after the program. Which disc has it is not known.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same parts in another place

## Technical specification

The file has 10,277 bytes and isn't packed.

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `EF 7E` |
| 2 | `$7EEF` | a program of 273 bytes that shows the picture |
| 275 | `$8000` | bitmap, 8,000 bytes |
| 8,275 | `$9F40` | screen memory, 1,000 bytes |
| 9,275 | `$A328` | colour memory, 1,000 bytes |
| 10,275 | `$A710` | background |

From the bitmap on this is the layout of a [KoalaPainter](../k/koalapainter.md) picture: 160 × 200 pixels, where 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory.

## Open questions and notes

- The C64 format list gives `$7FEF` for the start of the program, but `$7EEF` for that of the file. GoDot's 273 bytes fit `$7EEF`.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CDU-Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CDU-Paint), CC0
- [dexvert: `src/format/image/cdu.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/cdu.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 79
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: CDU Paint loader](https://www.godot64.de/german/l_cdupnt.htm)
- [CDU-Paint](https://csdb.dk/release/?id=50245)
