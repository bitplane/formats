---
id: eggpaint
name: "EggPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["trp"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1993"
registry_ids:
  just_solve: "EggPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eggPaint"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# EggPaint

EggPaint (or Egg Paint) is a paint program for the Atari Falcon. Its pictures are uncompressed, with 16 bits per pixel. They are very similar to those of [GodPaint](../g/godpaint.md) and [Spooky Sprites](../s/spooky-sprites.md).

## How to recognise it

Files begin with the signature "`TRUP`".

Some files are compressed with [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice), and begin with "`ICE!`".

Names other tools give it: `EggPaint bitmap`, `True Colour Picture bitmap`, `deark: eggpaint`, `Egg Paint :trup:`.

## Versions and variants

Files are plain, or packed as a whole with the general packer [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture; read only |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: EggPaint file format](https://temlib.org/AtariForumWiki/index.php/EggPaint_file_format)

## Samples

- [chossupzip.zip](http://no-fragments.atari.org/no_fragments_04/archive/magazine/chosneck/chossupzip.zip)
- [escp072.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/gfx/escp072.zip)
- [hmmm_src.zip](http://no-fragments.atari.org/no_fragments_04/archive/work/sources/hmmm_src.zip)
- <http://whatis.rest7.com/how-to-open-trp-file>
- [dexvert samples: eggPaint](https://sembiance.com/fileFormatSamples/image/eggPaint/)

## Original software

No copy was found. The items of the Internet Archive were searched by title.

## Related formats

- [GodPaint](../g/godpaint.md): the same pixels with a 6-byte header
- [Spooky Sprites](../s/spooky-sprites.md): same layout, but beginning with `tru?`

## Technical specification

Big-endian. `TRUP`, width and height (2 bytes each), then 2 bytes per pixel: 5 bits red, 6 green, 5 blue.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EggPaint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 236
- [dexvert: `src/format/image/eggPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eggPaint.js)
- [recoil: `recoil.fu` line 14808](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14808)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 135
- [AtariForumWiki: EggPaint](https://temlib.org/AtariForumWiki/index.php/EggPaint_file_format)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (EggPaint bitmap)
