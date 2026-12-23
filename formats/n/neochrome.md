---
id: neochrome
name: "NEOchrome"
also_known_as: []
kinds: ["raster"]
extensions: ["neo"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "NEOchrome"
  pronom: []
  wikidata: ["Q28049507"]
  loc: []
  dexvert: ["neochrome"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# NEOchrome

NEOchrome format is a raster image file format associated with the NEOchrome graphics editor for Atari ST.

See also [NEOchrome Master](../n/neochrome-master.md).

## How to recognise it

Names other tools give it: `deark: neochrome`, `Neochrome :neo:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| RECOIL | decodes the picture |
| deark | decodes the picture |
| netpbm neotoppm | decodes the picture |
| abydosconvert | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=Neochrome)
- [ST Picture Formats](https://temlib.org/AtariForumWiki/index.php/ST_Picture_Formats)
- [Atari ST Graphics Formats File Format Summary](https://www.fileformat.info/format/atari/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://samples.libav.org/image-samples/atarist/neochrome/>
- <http://cd.textfiles.com/806atari/001-200/173/NEOPICS/>
- <http://cd.textfiles.com/atarilibrary/atari_cd01/DRAWING/NEO.14/>
- [ST Library](http://www.page6.org/st_lib/st_lib.htm) → [ST3](http://www.page6.org/st_lib/standard/st0003.php), [ST72](http://www.page6.org/st_lib/standard/st0072.php), [ST377](http://www.page6.org/st_lib/standard/st0377.php)
- [dexvert samples: neochrome](https://sembiance.com/fileFormatSamples/image/neochrome/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

NEOchrome files have a 128-byte header, followed by 32000 bytes of uncompressed image data, for a total file size of 32128 bytes.

NEOchrome images are 320×200 pixels, with 16 colors.

The format may seem to allow for other video modes, and other image dimensions. However, such files are generally not supported, and are probably not valid.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/NEOchrome>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NEOchrome), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 500
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/neochrome.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neochrome.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 293
