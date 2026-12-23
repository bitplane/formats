---
id: neochrome-master
name: "NEOchrome Master"
also_known_as: []
kinds: ["raster"]
extensions: ["neo", "rst"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Chaos, Inc. of The Delta Force"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "NEOchrome Master"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# NEOchrome Master

Pictures from NEOchrome Master, an improved version of Atari's [NEOchrome](../n/neochrome.md) made by Chaos, Inc. of the Atari ST group The Delta Force. It can change the palette on every row of the picture, and it needs an extra file or an extra block for that.

## How to recognise it

The picture alone looks like any NEOchrome or [ILBM](../i/ilbm.md) file. One of these is added:

- a file with the same name and the extension `.rst`, 6,800 bytes long
- a block `RAST` in an ILBM file

## Versions and variants

The program's text lists its versions from 2.07 to 2.26, without dates. Version 2.19 was the first official release.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads `.neo` with its `.rst` file, and ILBM files with a `RAST` block |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NEOchrome Master](https://temlib.org/AtariForumWiki/index.php/Neochrome_Master), Atari Forum Wiki: the text file that comes with the program. It has the layout of the object files, but not of the `.rst` files

## Samples

- [RECOIL formats](http://recoil.sourceforge.net/formats.html) → examples.zip → FISH.neo
- [dexvert samples: neochrome](https://sembiance.com/fileFormatSamples/image/neochrome/)

## Original software

- [Atarimania](http://www.atarimania.com/utility-atari-st-neochrome-master_31598.html)
- [Dead Hackers Society: pixel painters](https://dhs.nu/files.php?t=pixelpainter)

According to its text file, the program writes NEOchrome, Degas and IFF pictures.

## Related formats

- [NEOchrome](../n/neochrome.md): the ordinary pictures
- [ILBM](../i/ilbm.md): the other kind of picture file
- [Spectrum 512](../s/spectrum-512.md): also changes the palette while the picture is drawn

## Technical specification

From RECOIL's source. The `.rst` file has 200 entries of 34 bytes. Each has the number of a row and the 16 colours used on that row, all as 2-byte big-endian numbers. The entries may be in any order. A `RAST` block has the same entries.

The program also saves cut-out objects. These files begin with `NEOOBJ`, and the program's text describes them.

## Open questions and notes

- The wiki says that `.rst` probably holds only colours. RECOIL's source confirms it.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NEOchrome_Master), CC0
- [RECOIL's source](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- <https://temlib.org/AtariForumWiki/index.php/Neochrome_Master>
