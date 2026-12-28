---
id: vidcom-64
name: "Vidcom 64"
also_known_as: []
kinds: ["raster"]
extensions: ["vid"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1985"
registry_ids:
  just_solve: "Vidcom 64"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vidcom64"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Vidcom 64

Pictures from Vidcom 64, a paint program for the Commodore 64.

## How to recognise it

Files start with `00 58`, the address where the picture is loaded, and are 10,050 bytes long. [Drazpaint](../d/drazpaint.md) files start with the same two bytes, so check the length too.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: three fixed sizes, plain C64 multicolour data |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: Vidcom loader](https://www.godot64.de/german/l_vidcom.htm): the parts of the file and its name on disk (in German)

### More links

- <https://csdb.dk/release/?id=21555>

## Samples

- [dexvert samples: vidcom64](https://sembiance.com/fileFormatSamples/image/vidcom64/)

## Original software

None recorded yet.

## Related formats

- [Drazpaint](../d/drazpaint.md): same load address, other layout

## Technical specification

From RECOIL's decoder. The picture uses the C64's multicolour mode: 160 × 200 pixels, each twice as wide as high, with up to four colours in each block of 4 × 8 pixels.

| Place | Length | What it holds |
|---|---|---|
| 0 | 2 | Load address |
| 2 | 1,000 | Colour memory |
| 1,026 | 1,000 | Screen memory, with two more colours for each block |
| 2,026 | 1 | Background colour |
| 2,050 | 8,000 | The pixels |

The numbers count from the start of the file.

The file goes to `$5800` to `$7F3F` in memory and has 10,050 bytes, 40 blocks on disk. Of the four values of a pixel, 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory. On disk the names start with `B.`.

## Open questions and notes

- csdb.dk has a [page about the program](https://csdb.dk/release/?id=148956), which may give an earlier date. The site refuses automated readers, so it was not opened.
- The C64 format list names OMEGA as the maker, GoDot's page an English company Alpha. GoDot adds that the program also makes high-resolution pictures; their layout isn't described.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Vidcom_64), CC0
- [dexvert: `src/format/image/vidcom64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vidcom64.js)
- [recoil: `recoil.fu` line 10876](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10876)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 460
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Vidcom loader](https://www.godot64.de/german/l_vidcom.htm)
