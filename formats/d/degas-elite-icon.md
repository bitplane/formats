---
id: degas-elite-icon
name: "DEGAS Elite icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Tom Hudson"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DEGAS Elite icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasEliteIcon"]
opened_by: "open tool"
status: researched
needs: []
---

# DEGAS Elite icon

An icon saved by DEGAS Elite, Tom Hudson's paint program for the Atari ST, as a piece of C source code that a programmer could paste into a program. It is close to [XBM](../x/xbm.md), but black and white and made of 16-bit words.

## How to recognise it

Extension `.icn`. Text that starts with a comment (`/*`) and contains `DEGAS Elite Icon Definition`, then `#define` lines for `ICON_W`, `ICON_H` and `ICONSIZE`.

Names other tools give it: `DEGAS Elite Icon Definition`.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: up to 255 by 255 pixels; read only, since 2.0.1 (2013), when it was called FAIL |
| wuimg | decodes the picture |
| Konvertor | listed by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DEGAS Elite manual](https://archive.org/details/degas-elite-integral-solutions) (Batteries Included, 1986), Appendix E, page 76: the layout, with an example
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)

## Samples

- [DISK.ICN](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BLOCKS/DISK.ICN)
- [dexvert samples: degasEliteIcon](https://sembiance.com/fileFormatSamples/image/degasEliteIcon/)

## Original software

- DEGAS Elite, by Tom Hudson, published by Batteries Included in 1986; Atari ST. Brush and block files from the program's disk are at [textfiles.com](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/)

## Related formats

- [DEGAS image](../d/degas-image.md): the program's pictures
- [DEGAS Elite brush](../d/degas-elite-brush.md): brushes from the same program
- [XBM](../x/xbm.md): similar idea, C source holding a picture

## Technical specification

C source text. From RECOIL's parser, in this order:

- `#define ICON_W`, `ICON_H` and `ICONSIZE`, as hexadecimal numbers; `ICONSIZE` is the number of 16-bit words, which is width rounded up to 16, divided by 16, times height
- `int image[ICONSIZE] = {`, then that many hexadecimal words separated by commas, then `};`

Each word is 16 pixels, leftmost pixel in the highest bit. A set bit is black.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DEGAS_Elite_icon), CC0
- [dexvert: `src/format/image/degasEliteIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/degasEliteIcon.js)
- [recoil: `recoil.fu` line 14409](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14409)
- Date: DEGAS Elite, 1986, [Wikipedia: DEGAS (software)](https://en.wikipedia.org/wiki/DEGAS_%28software%29)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DEGAS Elite Icon Definition)
- [RECOIL release news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)
