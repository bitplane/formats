---
id: afli-editor
name: "AFLI-Editor"
also_known_as: ["AFLI"]
kinds: ["raster"]
extensions: ["afl", "afli"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AFLI-Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["afl"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# AFLI-Editor

Pictures from AFLI-Editor, a drawing program for the Commodore 64. Each strip of 8 × 1 pixels has its own two colours, where the computer's normal high-resolution mode shares two colours over 8 × 8 pixels.

## How to recognise it

The file is 16,385 bytes long. The first two bytes are the load address, and there is no signature. The extension `.afl` may not be original; dexvert's author calls it "somewhat made up".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads files of 16,385 bytes |
| dexvert | recognises them but does not convert; its author had one sample and got a garbled picture from RECOIL and view64 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, for version 2.0

### More links

- [AFLI-Editor v1.1](https://csdb.dk/release/?id=7166)
- [AFLI-Editor v2.0 by Topaz Beerline](https://demozoo.org/productions/201821/)
- [AFLI-Editor v2.1 by Topaz Beerline](https://csdb.dk/release/?id=158848)

## Samples

- [dexvert samples: afl](https://sembiance.com/fileFormatSamples/image/afl/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

- 2 bytes: load address
- 8 blocks of 1,024 bytes: the colours for lines 0 to 7 of each character row
- 8,000 bytes from offset 8194: the picture, one bit per pixel

RECOIL leaves out the first three characters of each row, calling them the "FLI bug", and gives a picture 296 pixels wide and 200 high.

The file goes to `$4000` to `$7FFF` in memory; RECOIL expects 16,385 bytes. Each colour byte has the colour of the set bits in the high half and that of the clear bits in the low half. The bitmap is stored in squares of 8 × 8 pixels, 8 bytes each.

## Open questions and notes

- The release pages on csdb.dk refuse automated readers, so the versions named in the wiki (1.1, 2.0 and 2.1) were not checked.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=4388>, a site that refuses automated readers
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AFLI-Editor), CC0
- [recoil: `recoil.fu` line 10826](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10826)
- [dexvert: `src/format/image/afl.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/afl.js)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [AFLI-Editor v1.1](https://csdb.dk/release/?id=7166)
- [AFLI-Editor v2.0 by Topaz Beerline](https://demozoo.org/productions/201821/)
- [AFLI-Editor v2.1 by Topaz Beerline](https://csdb.dk/release/?id=158848)
