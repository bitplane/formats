---
id: gunpaint
name: "Gunpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["gun", "ifl"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Gunpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gunpaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Gunpaint

Gunpaint is a paint program for the Commodore 64. It shows two pictures in turn, which gives the eye more colours. A picture is 296 by 200 pixels.

## How to recognise it

Extension `.gun` or `.ifl`. Files are 33,603 bytes long (RECOIL also accepts 33,602) and begin with `00 40`, the load address.

Names other tools give it: `IFLI :gun:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the parts of the file by their memory addresses
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm): the parts of the file and how the two pictures work together (in German)

## Samples

- [dexvert samples: gunpaint](https://sembiance.com/fileFormatSamples/image/gunpaint/)

## Original software

- [Gunpaint](https://csdb.dk/release/?id=182017), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the graphics trick that it uses
- [Funpaint](../f/funpaint.md): a similar format

## Technical specification

The numbers in the first column count from the start of the file, with its load address. The C64 format list and RECOIL agree on this table.

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 40` |
| 2 | `$4000` | eight sets of screen colours for the first picture, 1,024 bytes each; set n is for the lines whose number modulo 8 is n |
| 1,002 | `$43E8` | the text `GUNPAINT (JZ) `, in the unused end of the first set |
| 8,194 | `$6000` | bitmap of the first picture, 8,000 bytes |
| 16,209 | `$7F4F` | background colours of lines 0 to 176 |
| 16,386 | `$8000` | colour memory, 1,000 bytes, used for both pictures |
| 17,410 | `$8400` | eight sets of screen colours for the second picture |
| 18,410 | `$87E8` | 20 background colours for lines 177 to 196 |
| 25,602 | `$A400` | bitmap of the second picture, 8,000 bytes |

Lines 197 to 199 have the same background colour as line 196. The files end at `$C340`; what the last byte means isn't known. Nothing is packed.

Both pictures are in the multicolour mode of the C64: 00 is the background colour of the line, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. They are shown in turn, the second one moved sideways by one pixel. The first three cells of each row can't be used, because the video chip can't load new colours for them; RECOIL leaves them out.

## Open questions and notes

- GoDot's page says that the rest of the background colours follows the second bitmap. The C64 format list and RECOIL both have it at 18,410.

## Sources

- Date: <https://csdb.dk/release/?id=182017>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gunpaint), CC0
- [dexvert: `src/format/image/gunpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/gunpaint.js)
- [recoil: `recoil.fu` line 11308](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11308)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 179
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm)
