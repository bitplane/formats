---
id: oric-hires-screen
name: "Oric HIRES screen"
also_known_as: []
kinds: ["raster"]
extensions: ["hrs", "hir", "tap"]
mime_types: []
platforms: ["Oric"]
developers: []
first_released: "1983"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "Oric HIRES screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hrs"]
opened_by: "open tool"
status: researched
needs: []
---

# Oric HIRES screen

A full screen from the Oric, a home computer from 1983. It has 240×200 pixels and 8 colours.

## How to recognise it

The screen itself has 8,000 bytes and no signature. Many files put a tape header first. It begins with three or more bytes `16`, and then `24`. The extensions are `.hrs`, `.hir` and `.tap`.

Names other tools give it: `Oric Tape Image`, `Hires Oric :otap:`.

## Versions and variants

| Kind | Extension in XnView | Source |
|---|---|---|
| only the screen | `.hir` | [NConvert](https://www.xnview.com/en/nconvert/) |
| with a tape header | `.tap` | [NConvert](https://www.xnview.com/en/nconvert/) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture, with or without a tape header |
| XnView | in its format list |
| [libpipi](http://caca.zoy.org/wiki/libpipi/oric) | reads and writes `.tap` |
| [PictConv](https://osdk.org/index.php?page=documentation&subpage=pictconv) | listed by the ArchiveTeam wiki. The site does not allow automatic visits, so the link was not checked. |
| [img2oric](http://caca.zoy.org/browser/www/img2oric/img2oric.c?rev=2847) (C) | writes only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Oric graphics in libpipi](http://caca.zoy.org/wiki/libpipi/oric), Caca Labs: how the colours work

## Samples

- <https://norayr.am/RetroComputing/Oric/Magritte/Magritte.html>
- <http://oric-soft.bedroomlan.org/files/DISKS/> → images*.zip → ...
- <https://discmaster.textfiles.com/browse/11986/2007-01-13_www.messroms.de.zip/ORIC1/IMAGES> → *.ZIP → *.tap
- [dexvert samples: hrs](https://sembiance.com/fileFormatSamples/image/hrs/)

## Original software

None recorded yet.

## Related formats

- [Oric font](../o/oric-font.md)

## Technical specification

Every row has 40 bytes, and a byte is 6 pixels. In a group of six there can be only two colours, the ink and the background. A byte can also change the ink or the background for the rest of the row, and then its own six pixels show only the background. The highest bit turns the colours into their opposites.

If bits 5 and 6 of a byte are both 0, it is such a change: 0 to 7 set the ink, 16 to 23 the background, and other values only show the background. Else the lowest 6 bits are the pixels, the leftmost in bit 5, and 1 is ink. Every row starts with white ink (7) on black (0). The colours are 1 red, 2 green, 4 blue and their sums.

The tape header has a few fixed bytes, the first and last address of the data, and a name that ends with a zero.

## Open questions and notes

- Some versions of img2oric had a [probable bug](http://caca.zoy.org/changeset/2847), so there may be bad `.tap` files, such as [this one](http://caca.zoy.org/raw-attachment/wiki/libpipi/oric/output.tap).

## Sources

- Date: <https://en.wikipedia.org/wiki/Oric_(computer)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Oric_HIRES_screen), CC0
- [recoil: `recoil.fu` line 5751](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5751)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 312
- <http://caca.zoy.org/wiki/libpipi/oric>
