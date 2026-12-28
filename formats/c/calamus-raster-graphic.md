---
id: calamus-raster-graphic
name: "Calamus Raster Graphic"
also_known_as: ["CRG"]
kinds: ["raster"]
extensions: ["crg"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["DMC GmbH", "invers Software"]
first_released: "~1987"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "Calamus Raster Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["crg", "delmPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Calamus Raster Graphic

A black and white picture of the desktop publishing program Calamus for the Atari ST. DMC first released the program in 1987; invers Software took it over in 1997.

## How to recognise it

CRG files apparently begin with the ASCII signature "`CALAMUSCRG`".

Names other tools give it: `Calamus Raster Graphic bitmap`, `deark: crg`, `Calamus :crg:`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header CALAMUSCRG, packed one-colour picture of any size |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c), module `crg`
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCrg`
- [Atari-Forum Wiki: Calamus Raster Graphic](https://temlib.org/AtariForumWiki/index.php/Calamus_Raster_Graphic_file_format): the same header, and the two bytes at the end

## Samples

- <http://cd.textfiles.com/suzybatari2/new_file/extras/dtp/calamus/cal_pics/>
- [dexvert samples: crg](https://sembiance.com/fileFormatSamples/image/crg/)
- [dexvert samples: delmPaint](https://sembiance.com/fileFormatSamples/image/delmPaint/)

## Original software

- [Calamus 1.09n](https://archive.org/details/dmc-calamus-v1.09n), DMC, September 1990, two disks, for the Atari ST
- [Calamus for Windows 95](https://archive.org/details/CALAMUS_ZIP), October 1995

None of them was opened for this page.

## Related formats

- [Calamus Vector Graphic](../c/calamus-vector-graphic.md): drawings of the same program
- [Calamus document](../c/calamus-vector-document.md)

## Technical specification

What the ArchiveTeam wiki says:

### Format details

[Partial decoding, based on analysis of a small number of CRG files. This may be incorrect.]

Multi-byte integers are big-endian.

| Offset | Length | Field | Observed values | Details |
|---|---|---|---|---|
| 0 | 10 | signature | "`CALAMUSCRG`" |  |
| 10 | 2 |  | `03 e8` | Unknown. By analogy to [CVG](../c/calamus-vector-graphic.md), maybe a code for the format version. |
| 12 | 2 |  | `00 02` | Unknown. By analogy to CVG, maybe a code for the page size. |
| 14 | 4 |  | (file size, minus 24) |  |
| 18 | 2 |  | `00 80` | Unknown |
| 20 | 4 | width |  | Image width in pixels |
| 24 | 4 | height |  | Image height in pixels |
| 28 | 4 |  | (various) | Unknown |
| 32 | 1 |  | `01` | Unknown |
| 33 | 1 |  | `00` | Unknown |
| 34 | 4 |  | `ff ff ff ff` | Unknown |
| 38 | 4 | cmpr_size |  | Size of compressed image data, in bytes |
| 42 | cmpr_size | cmpr_image_data |  | Compressed image data (see below) |

#### RLE compression

The compressed data consists of a code byte, followed by one or more data bytes, followed by another code byte, and so on. To decompress:

| Code byte (N) | Instructions |
|---|---|
| N ≤ 127 | Emit the next N + 1 bytes literally. |
| N ≥ 128 | Emit the next byte N−127 times. |

(This is essentially the same algorithm as in [TGA](../t/tga.md), but byte-oriented instead of pixel-oriented.)

After decompression, pixels are in left-to-right, top-to-bottom order. The format is 8 pixels per byte, most significant bit first, white is 0. Rows are padded to the next byte boundary.

By the Atari-Forum Wiki, two more bytes follow the packed pixels. Their meaning isn't known; `FF FF` was seen, and `0D 0A` in files by EC-Paint. It also takes the `00 80` at offset 18 for a code for the page size.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Calamus_%28software%29>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Calamus_Raster_Graphic), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 146 (marked experimental)
- [dexvert: `src/format/image/crg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/crg.js)
- [recoil: `recoil.fu` line 12500](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12500)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 84
- [Wikipedia: Calamus](https://en.wikipedia.org/wiki/Calamus_%28software%29)
- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [Atari-Forum Wiki: Calamus Raster Graphic](https://temlib.org/AtariForumWiki/index.php/Calamus_Raster_Graphic_file_format)
