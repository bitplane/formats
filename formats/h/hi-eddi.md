---
id: hi-eddi
name: "Hi-Eddi"
also_known_as: []
kinds: ["raster"]
extensions: ["hed"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Hans Haberl"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Hi-Eddi"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hiEddi"]
opened_by: "open tool"
status: researched
needs: []
---

# Hi-Eddi

Hi-Eddi is a paint program for the Commodore 64 by Hans Haberl. It was first printed in the magazine 64'er in January 1985, for readers to type in. A picture is 320 by 200 pixels, with 2 colours in each square of 8 by 8 pixels.

## How to recognise it

Files are always exactly 9218 bytes long.

Names other tools give it: `Hi-Eddi :hed:`.

## Versions and variants

| Kind | Memory | Source |
|---|---|---|
| black and white | `$2000`–`$3FFF` | C64-Wiki |
| colour | `$2000`–`$4400` | C64-Wiki |

RECOIL and the ArchiveTeam wiki only know the colour kind.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| abydos | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Tom's Viewer | old viewer, used by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64-Wiki: Hi-Eddi](https://www.c64-wiki.de/wiki/Hi-Eddi) (in German), with the file format
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: Hi-Eddi loader](https://www.godot64.de/german/l_hieddi.htm): the parts of the file, and the magazine that printed the program (in German)

## Samples

- [dexvert samples: hiEddi](https://sembiance.com/fileFormatSamples/image/hiEddi/)

## Original software

- [Hi-Eddi](https://csdb.dk/release/?id=180430), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: two bytes of load address, 8,000 bytes of pixels, and the colours from offset 8,194.

The load address is `$2000`. The bitmap lies at `$2000` and the colours at `$4000` to `$43E7`, one byte for each square of 8 × 8 pixels: the high half is the colour of the set bits, the low half that of the clear bits. The file has 37 blocks on disk. For pictures without colours GoDot takes black for the set bits and light green for the clear ones, as Hi-Eddi does. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: [C64-Wiki: Hi-Eddi](https://www.c64-wiki.de/wiki/Hi-Eddi) (January 1985)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hi-Eddi), CC0
- [dexvert: `src/format/image/hiEddi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hiEddi.js)
- [recoil: `recoil.fu` line 10722](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10722)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 192
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Hi-Eddi loader](https://www.godot64.de/german/l_hieddi.htm)
