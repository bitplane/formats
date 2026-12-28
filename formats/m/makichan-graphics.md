---
id: makichan-graphics
name: "MAKIchan Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["mag", "max", "mki"]
mime_types: []
platforms: ["NEC PC-88", "NEC PC-98", "Sharp X68000", "MSX2"]
developers: ["Woody-Rinn"]
first_released: "<=1991"
date_basis: "sourced; MAG came out in February 1991, and MAKI is older"
registry_ids:
  just_solve: "MAKIchan Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["makichan"]
opened_by: "open tool"
status: researched
needs: []
---

# MAKIchan Graphics

Picture formats by Woody Rinn that were widely used in Japan before the web, mostly on NEC PC-98 computers. The first is MAKI (`.mki`). The second is MAG (`.mag`), which Japanese users also called "maguro" (tuna). MAX (`.max`) is a kind of MAG for MSX2+ computers, with their special colours.

## How to recognise it

- MAKI: begins with `MAKI01A ` or `MAKI01B `.
- MAG and MAX: begins with `MAKI02  ` (two spaces).

Names other tools give it: `MAG v2 bitmap`, `Maki-chan v2 image`, `deark: makichan`, `MAGIchan graphics :mag:`, `image:Otemoto.MagFormat`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MAKI, kinds A and B | before February 1991 | 640×400 pixels, 16 colours | [Mooncore](https://mooncore.eu/bunny/txt/makichan.htm), [Japanese Wikipedia](https://ja.wikipedia.org/wiki/MAG%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88) |
| MAG | 13 February 1991 | Any size, up to 256 colours, smaller files | [Japanese Wikipedia](https://ja.wikipedia.org/wiki/MAG%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88) |
| MAX | not found | MAG with the MSX2+ colour system | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MAKIchan_Graphics) |

## What opens it

| Program | What it does |
|---|---|
| [deark](https://entropymine.com/deark/) | decodes the picture |
| RECOIL | decodes MAKI A and B, and MAG |
| wuimg | decodes the picture |
| GARbro | converts MAG |
| sakutool (part of SuperSakura) | turns MAKI, MAG and MAX into PNG |
| mag2png | [archived copy](https://web.archive.org/web/20130926202300/http://www1.linkclub.or.jp/~zhidao/zlab/computing/mag2png.html), MAG only, with source |
| [XV with the Japanese patches](https://github.com/DavidGriffith/xv) | MAG and MAKI, if switched on when it is built |
| IrfanView | MAG only |
| Farbfeld Utilities | MAKI only |
| [MKIP100](https://www.vector.co.jp/soft/dos/art/se023766.html) by Masafumi Kitamura (DOS, freeware, August 1995) | turns `.mki` into DJP or BMP |
| GV, Xee, XnView | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Maki-chan Graphics](https://mooncore.eu/bunny/txt/makichan.htm): a full description in English of both formats, with copies of the Japanese originals ("MAKI bible", "MAG bible")
- [MAG format on Japanese Wikipedia](https://ja.wikipedia.org/wiki/MAG%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88)
- [Forum discussion](http://newsgroup.xnview.com/viewtopic.php?f=35&t=23963)
- [MAKI file layout](http://www.jisyo.com/viewer/faq/maki_tech.htm) and [MAG file layout](http://www.jisyo.com/viewer/faq/mag_tech.htm) (not checked: the site refuses automated readers)

## Samples

- [Maki-chan discussion](https://bitbucket.org/WAHa_06x36/xee/issues/309/add-support-to-the-japanese-maki-chan) (dead link, no archived copy found) → MAG-MAX_samples.zip, MoreMAGfiles.zip
- <http://www.msxarchive.nl/pub/msx/graphics/mag/> (adult-oriented images)
- <http://www.ateliermw.com/cglib/ewakalst0001.html> (adult-oriented; NSFW thumbnails)
- [dexvert samples: makichan](https://sembiance.com/fileFormatSamples/image/makichan/)

## Original software

- Multi Paint, first called Maguro Paint System, by the same author; [Mooncore](https://mooncore.eu/bunny/txt/makichan.htm) links to disk images. It was sold from 1992.
- [Multipaint](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FMultipaint%2FMultipaint%20%5BFD%5D.zip) (329,210 bytes) for the PC-98, in the [Neo Kobe set for that computer](https://archive.org/details/NeoKobe-NecPc-98012017-11-17) at the Internet Archive; by its name the same program. It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

**MAKI**, big-endian: the 8-byte signature, 4 letters for the computer, 20 bytes of text, sizes, position, width and height, then 16 colours (green, red, blue) at offset 48. From offset 96 come 1000 bytes of flags, more flags, and the pixels. The flags say which pixel pairs differ from the pair two rows (kind A) or four rows (kind B) above. Pictures are always 640×400.

Each of the 8,000 bits at 96 stands for a block of 4 bytes by 4 rows (a byte is two pixels), row of blocks by row of blocks, highest bit first. If it is 1, the next 2 bytes from offset 1,096 on hold a bit for each byte of the block, else all 16 are 0. The pixel data begin where these flags end. Where a flag is 1, the next byte is combined by exclusive or with the byte two or four rows above; where it is 0, that byte is taken as it is. Above the picture everything is 0.

**MAG**, little-endian: the signature, 4 letters for the computer, a text that ends with `1A`, and then a header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | kind of computer |
| 2 | 1 | settings for that computer |
| 3 | 1 | screen mode; the top bit means 256 colours |
| 4 | 2 × 4 | left, top, right and bottom edge |
| 12 | 4 | where flags A begin |
| 16 | 4 + 4 | where flags B begin, and their size |
| 24 | 4 + 4 | where the colours of the pixels begin, and their size |
| 32 | | palette, green, red, blue |

All places count from the byte after `1A`.

The flags tell which groups of pixels are copies of earlier ones. A row takes one bit of flags A for every 4 bytes, highest bit first. If it is 1, the next byte of flags B is combined by exclusive or with the flag byte at the same place in the row above; if it is 0, that byte stays. It starts as 0. The high half of the flag byte is for the first 2 bytes of pixels, the low half for the next 2:

| Half | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| bytes to the left | new | 2 | 4 | 8 | 0 | 2 | 0 | 2 | 4 | 0 | 2 | 4 | 0 | 2 | 4 | 0 |
| rows up | | 0 | 0 | 0 | 1 | 1 | 2 | 2 | 2 | 4 | 4 | 4 | 8 | 8 | 8 | 16 |

0 takes the next 2 bytes from the colours. The width is right − left + 1, with left rounded down to a multiple of 8 pixels (4 with 256 colours). With 16 colours the left pixel is in the high half of a byte. In some screen modes, pixels are twice as high as wide.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MAKIchan_Graphics), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 462
- [dexvert: `src/format/image/makichan.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/makichan.js)
- [recoil: `recoil.fu` line 10093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10093)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 257
- Date: [MAG format on Japanese Wikipedia](https://ja.wikipedia.org/wiki/MAG%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88)
- <https://mooncore.eu/bunny/txt/makichan.htm>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
