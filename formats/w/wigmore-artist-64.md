---
id: wigmore-artist-64
name: "Wigmore Artist 64"
also_known_as: ["Artist 64"]
kinds: ["raster"]
extensions: ["wig", "a64"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1986"
registry_ids:
  just_solve: "Wigmore Artist 64"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artist64"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Wigmore Artist 64

Pictures from Wigmore Artist 64, a paint program for the Commodore 64.

## How to recognise it

Files are 10,242 bytes long. No signature is recorded.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the picture; since version 3.2.0 (January 2015) |
| abydos | reads the picture |
| XnView | in its list of formats; how much it reads was not found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout
- [GoDot: Artist 64 loader](https://www.godot64.de/german/l_artist.htm): the parts of the file, its name on disk and how it differs from Blazing Paddles (in German)

### More links

- [Wigmore Artist 64](http://csdb.dk/release/?id=17037), from the C-64 Scene Database

## Samples

- [dexvert samples: artist64](https://sembiance.com/fileFormatSamples/image/artist64/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's decoder. The picture uses the C64's multicolour mode: 160 × 200 pixels, with up to four colours in each block of 4 × 8 pixels.

| Place | Length | What it holds |
|---|---|---|
| 0 | 2 | Load address |
| 2 | 8,000 | The pixels |
| 8,194 | 1,000 | Screen memory, with two colours for each block |
| 9,218 | 1,000 | Colour memory |
| 10,241 | 1 | Background colour |

The numbers count from the start of the file.

The file goes to `$4000` to `$67FF` in memory and takes 41 blocks on disk; its name there starts with `P-`. The layout is that of [Blazing Paddles](../b/blazing-paddles.md) with another load address and another place for the background.

## Open questions and notes

- GoDot's page says that the background is the last byte of the screen memory or of the colour memory. The C64 format list and RECOIL only name the last byte of the file.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- <http://fileformats.archiveteam.org/wiki/Wigmore_Artist_64>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Wigmore_Artist_64), CC0
- [dexvert: `src/format/image/artist64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artist64.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 48
- [RECOIL news](https://recoil.sourceforge.net/news.html)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Artist 64 loader](https://www.godot64.de/german/l_artist.htm)
- [Wigmore Artist 64](http://csdb.dk/release/?id=17037)
