---
id: magic-painter
name: "Magic Painter"
also_known_as: []
kinds: ["raster"]
extensions: ["mgp"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Magic Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["magicPainter"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Magic Painter

Pictures from Magic Painter, a drawing program for 8-bit Atari computers, written in BASIC in 1984 by Ralf Fischer and Harald Menseicher.

## How to recognise it

Begins with `F4 0E 36 00` and is exactly 3,845 bytes long. The extension is `.mgp`.

Names other tools give it: `Magic Painter bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture, with one still frame of the moving rainbow effect |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

- [Magic Painter](http://gury.atari8.info/software/1550.php) in the Atari 8-bit Forever software list

## Samples

- [dexvert samples: magicPainter](https://sembiance.com/fileFormatSamples/image/magicPainter/)

## Original software

- [Magic Painter on Atarionline.pl](https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Magic%20Painter#Magic%20Painter)

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | colours |
| 5 | 1 | which colour is replaced by the rainbow effect |
| 6 | 3,839 | pixels, two bits each, 160×96 |

The last byte of the picture is missing from the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Magic_Painter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Magic_Painter), CC0
- [recoil: `recoil.fu` line 18297](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18297)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- <https://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=Magic%20Painter>
