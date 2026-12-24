---
id: tsb-picture
name: "TSB picture and text screen"
also_known_as: ["Tuned Simons' Basic image", "TSB image", "TSB screen", "ByPixx screen"]
kinds: ["raster", "text or character art"]
extensions: ["tim", "scr"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Arndt Dettke", "Hans Haberl"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# TSB picture and text screen

Screens saved with the command `SCRSV` of TSB ("Tuned Simons' Basic"), a rewritten and extended form of Simons' Basic for the Commodore 64. The command saves a text screen, a bitmap, or a bitmap with its colours. TSB sets no ending of its own; `.tim` and `.scr` are the ones GoDot uses.

## How to recognise it

There is no signature. The load address and the length give the kind:

| Load address | Bytes with the address | Blocks on disk | Kind |
|---|---|---|---|
| $0400 or $CC00 | 2,050 | 9 | text screen (`.scr`) |
| $E000 | 8,194 | 33 | bitmap alone |
| $E000 | 10,242 | 41 | bitmap with colours (`.tim`) |
| $E000 | 9,218 | 37 | bitmap and video RAM; only possible with a changed command |

## Versions and variants

The table above lists the kinds. The parts and their order are the same in all. ByPixx, a game, has text screens whose names begin with `byp.`; they also carry the background colour.

Text screens of the original Simons' Basic have another order of bytes and no load address.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads and saves pictures with colours; loads text screens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64-Wiki: SCRSV (TSB)](https://www.c64-wiki.de/wiki/SCRSV_%28TSB%29): the command, the kinds of files and how the order of bytes came about (in German)
- [C64-Wiki: TSB](https://www.c64-wiki.de/wiki/TSB): the BASIC and its history (in German)
- [GoDot: TSB loader](https://www.godot64.de/german/l_tsb.htm): pictures with colours (in German)
- [GoDot: TSB screens loader](https://www.godot64.de/german/l_tsbscreens.htm): text screens (in German)
- [GoDot: l_tsb.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_tsb.a) and [l_TSB-Screens.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_TSB-Screens.a): the sources

## Samples

None recorded yet.

## Original software

- The [C64-Wiki's page on TSB](https://www.c64-wiki.de/wiki/TSB) has a disk image with the BASIC.

## Related formats

- [PETSCII screen dump](../p/petscii-screen-dump.md): other text screens of Commodore computers
- [Hires-Bitmap](../h/hires-bitmap.md): plain bitmaps

## Technical specification

Nothing is packed. After the load address come the parts in this order:

1. The bitmap, if there is one: 8,192 bytes, of which the first 8,000 are seen. 25 rows of 40 cells, eight bytes for each cell from top to bottom.
2. The colours and characters: 2,048 bytes. One byte of colour RAM and one byte of video RAM take turns, colour RAM first, 1,024 of each. The first 1,000 of each belong to the cells of the screen, row by row.

For a text screen the video RAM holds the screen codes of the characters, and the low four bits of the colour RAM their colours. The file doesn't say which of the two built-in character sets is meant, and a changed character set isn't saved. The background colour isn't saved either, except in ByPixx screens, where it is the third byte from the end.

For a hires picture a set bit takes the high half of the cell's video RAM byte as its colour and a clear bit the low half. In a multicolour picture two bits make a pixel: 00 background, 01 the high half of the video RAM byte, 10 its low half, 11 the colour RAM.

TSB doesn't save the background colour or whether a picture is multicolour. GoDot's saver puts both in the last byte of the file: the highest bit is set for multicolour, and the low four bits are the background colour. C64-Wiki notes that people otherwise write the colour into the file name.

## Open questions and notes

- Dates found: Hans Haberl's extended command was printed in the magazine 64'er 3/85; Arndt Dettke finished TSB in 1986; pictures with colours came with TSB 2.20220. The first year of the format as TSB uses it isn't stated.

## Sources

- Date: no source
- [C64-Wiki: SCRSV (TSB)](https://www.c64-wiki.de/wiki/SCRSV_%28TSB%29)
- [C64-Wiki: TSB](https://www.c64-wiki.de/wiki/TSB)
- [GoDot: TSB loader](https://www.godot64.de/german/l_tsb.htm)
- [GoDot: TSB screens loader](https://www.godot64.de/german/l_tsbscreens.htm)
- [GoDot: l_tsb.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_tsb.a)
- [l_TSB-Screens.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_TSB-Screens.a)
