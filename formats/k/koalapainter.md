---
id: koalapainter
name: "KoalaPainter"
also_known_as: []
kinds: ["raster"]
extensions: ["koa", "gg", "gig", "kla"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "KoalaPainter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["koalaPaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# KoalaPainter

KoalaPainter (sometimes called Koala Paint) was a paint program included with the KoalaPad graphics tablet. This article is mainly about the graphics format associated with the Commodore 64 version of KoalaPainter, which was a popular image format on that platform.

There is an uncompressed format, and an [RLE-compressed](https://fileformats.archiveteam.org/wiki/Run-length_encoding) format. On platforms that use filename extensions, the compressed format may use a .gg extension.

## How to recognise it

Files begin with bytes `0x00 0x60` (representing the memory address at which the bitmap would normally be loaded).

Names other tools give it: `Koala Paint`, `Koala Paint (Compressed) :gg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain and packed |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Editor Desktop](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor_Desktop)
- [FreeImage](http://freeimage.sourceforge.net/) (uncompressed only?)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [KoalaPad](https://en.wikipedia.org/wiki/KoalaPad)
- [C64 Graphics File Format Specs](http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [The 8-Bit Guy: The KoalaPad - How we used to create graphics](https://www.youtube.com/watch?v=0JXi1WSSfHw) (video)

## Samples

- <http://cbmfiles.com/genie/HiResGraphicsListing.php>
- <http://whatis.rest7.com/how-to-open-koa-file>
- <http://whatis.rest7.com/how-to-open-koa-file>
- <https://tomseditor.com/gallery/?platform=commodore&format=multicolor>
- [dexvert samples: koalaPaint](https://sembiance.com/fileFormatSamples/image/koalaPaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Images use the C64's standard [16-color palette](https://fileformats.archiveteam.org/wiki/Commodore_64_color_palette). The dimensions are 160×200 pixels, though some viewers may horizontally replicate the pixels to make them 320×200. The format uses [Multicolor](https://fileformats.archiveteam.org/wiki/Multicolor) graphics mode of Commodore 64.

An uncompressed KoalaPainter file is exactly 10003 bytes in size, but depending on how it was migrated from the C64 platform, it may have some unused padding bytes appended to it.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KoalaPainter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KoalaPainter), CC0
- [dexvert: `src/format/image/koalaPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/koalaPaint.js)
- [recoil: `recoil.fu` line 10838](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10838)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 238
