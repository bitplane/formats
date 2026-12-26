---
id: neochrome
name: "NEOchrome"
also_known_as: []
kinds: ["raster"]
extensions: ["neo"]
mime_types: ["image/x-neo", "image/x-neochrome"]
platforms: ["Atari ST", "Atari STE"]
developers: ["Dave Staugas", "Atari"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "NEOchrome"
  pronom: []
  wikidata: ["Q28049507"]
  loc: []
  dexvert: ["neochrome"]
opened_by: "library"
status: researched
needs: []
---

# NEOchrome

Pictures from NEOchrome, an early paint program for the Atari ST. Dave Staugas of Atari wrote it. The pictures are 320×200 pixels with 16 colours and are not packed.

## How to recognise it

There is no real signature. The file is 32,128 bytes long and begins with zero bytes. The extension is `.neo`.

Names other tools give it: `deark: neochrome`, `Neochrome :neo:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NEOchrome | 1985 | 320×200, 16 colours | [Wikipedia](https://en.wikipedia.org/wiki/NEOchrome) |
| Virtual canvas | not found | 640×400, 16 colours, 128,128 bytes; begins with `BA BE`. From NEOchrome 0.9h, which came with Atari's 7800 development kit | [Atari Forum Wiki](https://temlib.org/AtariForumWiki/index.php/NEOchrome_file_format) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes both kinds |
| deark | decodes the picture |
| [Netpbm](https://netpbm.sourceforge.net/doc/neotoppm.html) | `neotoppm` reads, `ppmtoneo` writes |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| [pillow-degas](https://pypi.org/project/pillow-degas/) (Pillow plugin) | reads |
| XnView | in its format list |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NEOchrome](https://temlib.org/AtariForumWiki/index.php/NEOchrome_file_format), Atari Forum Wiki
- [Neochrome](https://wiki.multimedia.cx/index.php?title=Neochrome), MultimediaWiki
- [Atari ST Graphics Formats](https://www.fileformat.info/format/atari/egff.htm), Encyclopedia of Graphics File Formats

## Samples

- <http://samples.libav.org/image-samples/atarist/neochrome/> ([archived copy](https://web.archive.org/web/20191230075529/https://samples.libav.org/image-samples/atarist/neochrome/))
- <http://cd.textfiles.com/806atari/001-200/173/NEOPICS/>
- <http://cd.textfiles.com/atarilibrary/atari_cd01/DRAWING/NEO.14/>
- [ST Library](http://www.page6.org/st_lib/st_lib.htm) → [ST3](http://www.page6.org/st_lib/standard/st0003.php), [ST72](http://www.page6.org/st_lib/standard/st0072.php), [ST377](http://www.page6.org/st_lib/standard/st0377.php)
- [dexvert samples: neochrome](https://sembiance.com/fileFormatSamples/image/neochrome/)

## Original software

None recorded yet.

## Related formats

- [NEOchrome Animation](../n/neochrome-animation.md): the program's animations
- [NEOchrome Master](../n/neochrome-master.md): a later version by other people

## Technical specification

All numbers are big-endian and have 2 bytes, except the name.

| Byte | Meaning |
|---|---|
| 0 | zero |
| 2 | screen: 0 low, 1 medium, 2 high |
| 4 | palette of 16 colours, `0RGB` with 3 bits for each colour |
| 36 | file name, 12 characters |
| 48 | which colours move, for colour cycling |
| 50 | speed and direction of the cycling |
| 52 | number of steps before the next picture, for slide shows |
| 54, 56 | position of the picture, always 0 |
| 58, 60 | width 320 and height 200 |
| 62 | 66 bytes not used |
| 128 | 32,000 bytes, as in the screen's memory |

## Open questions and notes

- The header has fields for other screens and sizes. According to the wiki, such files are mostly not supported, and are probably not valid.
- The Encyclopedia of Graphics File Formats says that the header has 79 bytes and the picture 16,000. Its own table adds up to 128, and the other sources give 128 and 32,000.

## Sources

- Date: <https://en.wikipedia.org/wiki/NEOchrome>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NEOchrome), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 500
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/neochrome.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neochrome.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 293
- <https://temlib.org/AtariForumWiki/index.php/NEOchrome_file_format>
- <https://wiki.multimedia.cx/index.php?title=Neochrome>
- <https://www.fileformat.info/format/atari/egff.htm>
