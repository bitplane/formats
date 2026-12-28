---
id: amica-paint
name: "Amica Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["ami"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Oliver Stiller"]
first_released: "<=1988"
date_basis: "sourced limit: printed in a special issue of the magazine 64'er in 1988"
registry_ids:
  just_solve: "Amica Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ami"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Amica Paint

Pictures from Amica Paint, a drawing program for the Commodore 64.

## How to recognise it

There is no signature. Files are packed, so their length varies; dexvert expects between 1,000 and 14,000 bytes. The extension is `.ami`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: packed multicolour bitmap |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, the packing and its end mark
- [GoDot: Amica Paint loader](https://www.godot64.de/german/l_amica.htm): the parts of the file and its name on disk (in German)

### More links

- [Amica Paint v1.8](https://csdb.dk/release/?id=21508)
- [64'er Sonderheft 27](https://archive.org/details/64er_sonderheft_27), 1988 (in German): the program with its manual, which says that pictures are saved packed
- [How Amica Paint protected tampering with its credits](https://www.pagetable.com/?p=860), pagetable.com: the versions of 1988 and 1990

## Samples

- [dexvert samples: ami](https://sembiance.com/fileFormatSamples/image/ami/)

## Original software

- [Amica Paint 1.8](https://archive.org/details/d64_Amica_Paint_v1.8_1986_Oliver_Stiller), Commodore 64, 1986 by its title. It was not opened for this page.
- [Amica Paint 1.5](https://archive.org/details/d64_Amica_Paint_v1.5_1986_Oliver_Stiller), 1986 by its title. It was not opened for this page.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same picture data, unpacked

## Technical specification

After a 2-byte load address, the file is packed: `C2` is followed by a count and the byte to repeat, and any other byte stands for itself. `C2 00` ends the file. Unpacked there are 10,257 bytes:

| Place | Content |
|---|---|
| 0 | bitmap, 8,000 bytes |
| 8,000 | screen memory, 1,000 bytes |
| 9,000 | colour memory, 1,000 bytes |
| 10,000 | background |
| 10,001 | table for colours that change in turn, 256 bytes |

Up to the background this is the layout of a [KoalaPainter](../k/koalapainter.md) picture: 160 × 200 pixels, where 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory. What the bytes of the last table mean isn't described; RECOIL and GoDot leave them out.

On disk the name of a picture starts with `[B]`. Names with `[A]` belong to blocks, which are another kind of file.

## Open questions and notes

- The sources disagree on the load address: GoDot has `$4000`, the table in the C64 format list `$6000`, and its text on KoalaPainter `$4400`.

## Sources

- Date, as a limit: [64'er Sonderheft 27](https://archive.org/details/64er_sonderheft_27), 1988, and [pagetable.com](https://www.pagetable.com/?p=860) on the program
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Amica_Paint), CC0
- [dexvert: `src/format/image/ami.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ami.js)
- [recoil: `recoil.fu` line 10888](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10888)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 39
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Amica Paint loader](https://www.godot64.de/german/l_amica.htm)
- [Amica Paint v1.8](https://csdb.dk/release/?id=21508)
