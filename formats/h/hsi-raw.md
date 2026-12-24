---
id: hsi-raw
name: "HSI Raw"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "hst"]
mime_types: []
platforms: []
developers: ["Handmade Software"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "HSI Raw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hsiRaw"]
opened_by: "open tool"
status: researched
needs: []
---

# HSI Raw

HSI Raw is a simple raster image format associated with the [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) software from Handmade Software. Images are usually uncompressed, and either 8-bit palette color, or 24-bit truecolor. Other image types, and [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) compression, are possible, but are not documented.

The Image Alchemy documentation states that "HSI Raw format was originally intended as an internal format to Image Alchemy."

HSI presumably stands for "Handmade Software Inc."

## How to recognise it

Files begin with ASCII "`mhwanh`".

Names other tools give it: `HSI Raw bitmap`, `deark: hsiraw`, `HSI Raw :hsi:`.

## Versions and variants

Files have a version number at offset 6. deark knows version 4, and warns about others.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: 256 colours and full colour; refuses packed files and transparency |
| XnView | named in its format list, depth unknown |
| Image Alchemy | original program: reads and writes |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows pictures with 256 colours and some usual widths |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Refer to the [Image Alchemy documentation](https://fileformats.archiveteam.org/wiki/Image_Alchemy), Appendix F.
- [Game Extractor, `Viewer_RAW_MHWANH.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RAW_MHWANH.java): the same files in the game Ecstatica II, not recognised as HSI Raw

## Samples

- [dexvert samples: hsiRaw](https://sembiance.com/fileFormatSamples/image/hsiRaw/)

## Original software

- [Image Alchemy 1.10](https://archive.org/details/alchemy.1.10.tar), Linux, archive.org; writes the format

## Related formats

- [MPlayer bitmap font](https://fileformats.archiveteam.org/wiki/MPlayer_bitmap_font)

## Technical specification

What the ArchiveTeam wiki says:

### Notes

HSI Raw is a full-fledged image format, not a [raw bitmap](../r/raw-bitmap.md) format. Note that Image Alchemy also supports raw bitmap formats (which might also use the .raw file extension), in conjunction with its [BIF](../b/bif-image-alchemy.md) description format.

The .hst file extension is used by Image Alchemy when it generates a (picture of a) histogram of another image.

[MPlayer bitmap font](https://fileformats.archiveteam.org/wiki/MPlayer_bitmap_font) format uses an extension of HSI Raw, to support images wider than 65535 pixels. The origin of this extension is unknown.

### Layout

From deark's source. Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `mhwanh` |
| 6 | 2 | version; deark knows 4 |
| 8 | 2 | width; 0 in MPlayer's extension, where the width is in 4 bytes at 28 |
| 10 | 2 | height |
| 12 | 2 | number of colours in the palette; 0 for full colour |
| 14 | 2 | resolution across |
| 16 | 2 | resolution down |
| 18 | 2 | gamma |
| 20 | 2 | packing; 0 for none |
| 22 | 2 | opacity; 0 for none |
| 24 | 8 | not known |
| 32 | | palette with 3 bytes for each colour: red, green, blue; then the pixels |

The pixels go from top to bottom without filling: one byte each with a palette, otherwise red, green and blue.

## Open questions and notes

- How packed files and files with opacity are laid out isn't described here; deark refuses them.
- The game Ecstatica II has its full-screen pictures in this format, see [Ecstatica II background](../e/ecstatica-2-background.md). Game Extractor takes the high byte of the width for a kind of picture and calculates the width from the low byte, which only fits some widths. It also takes the first byte of a colour for blue.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HSI_Raw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HSI_Raw), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 186
- [dexvert: `src/format/image/hsiRaw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hsiRaw.js)
- [Game Extractor, `Viewer_RAW_MHWANH.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RAW_MHWANH.java)
