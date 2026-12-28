---
id: deskpic
name: "DeskPic"
also_known_as: []
kinds: ["raster"]
extensions: ["gfb"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Computer Fenestrations"]
first_released: "?1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DeskPic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gfb"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# DeskPic

GFB is the picture format of DeskPic, a program for Atari ST computers. The ArchiveTeam wiki quotes its author as having first made the format for another program, GemFrac.

## How to recognise it

`.gfb` files begin with ASCII "`GF25`".

Names other tools give it: `DeskPic bitmap`.

## Versions and variants

The first four bytes, `GF25`, include a version number; no other version was found. TrID separates files by number of colours: 2, 4, 16 or 256.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 2, 4, 16 or 256 colours; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: DeskPic file format](https://www.atari-wiki.com/index.php?title=DeskPic_file_format) (header layout)

## Samples

- [dexvert samples: gfb](https://sembiance.com/fileFormatSamples/image/gfb/)

## Original software

- [Desk_Pic](https://atariuptodate.de/en/10905/desk-pic) at AtariUpToDate, with links to two disks of public domain software that hold it
- [GEMFrac 2.2](https://atariuptodate.de/en/3547/gemfrac) (1989) at the same place, a program for fractals. It is probably the GemFrac for which the format was first made.

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

In short: big-endian, uncompressed; a 20-byte header, then bitplanes, then the palette at the end. The text below says 768 bytes for it, but RECOIL expects 1,536: 256 colours of three 2-byte numbers from 0 to 1,000, in the order of the Atari's VDI. In RECOIL a row of each plane is also filled up to 2 bytes, so its length is (width + 15) ÷ 16 × 2.

What the ArchiveTeam wiki says:

### Format

```
The GFB image format:
-------------------
It is a format that I use for the program GemFrac had once developed.
The following data can be found in this image format:
   4 bytes identifier (GF25 in this version)
   4 bytes number of colors.
   4 bytes width of the screen
   4 bytes height of the screen
   4 bytes size of the buffer to be allocated for the screen
     n bytes of graphic data, where n = ((image width + 7) / 8) * image height * planes,
     which corresponds to the largest allocated buffer.
768 bytes color table => max. 256 colors.
```

## Open questions and notes

The [page about Desk_Pic](https://atariuptodate.de/en/10905/desk-pic) on AtariUpToDate gives neither a version nor a year.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeskPic), CC0
- [recoil: `recoil.fu` line 13228](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13228)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DeskPic Bitmap)
- Maker: <https://atariuptodate.de/en/10905/desk-pic>
