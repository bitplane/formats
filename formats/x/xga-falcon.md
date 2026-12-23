---
id: xga-falcon
name: "XGA (Falcon)"
also_known_as: []
kinds: ["raster"]
extensions: ["xga"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "<=1993"
date_basis: "sourced limit: date of the readme file of an XGA tool"
registry_ids:
  just_solve: "XGA (Falcon)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xga"]
opened_by: "open tool"
status: researched
needs: []
---

# XGA (Falcon)

XGA is a family of [raw bitmap](../r/raw-bitmap.md) formats associated with Atari Falcon computers.

It is the same as [Falcon True Color](../f/falcon-true-color.md), except that the image dimensions may be different.

## How to recognise it

No signature. The file has 153,600 or 368,640 bytes.

Names other tools give it: `deark: falcon_xga`.

## Versions and variants

There are two sizes; see below.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: two sizes, 16-bit true colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

### More links

- [Falcon Image Utilities readme file](http://cd.textfiles.com/crawlycrypt1/falcon/graphics/xga__tga/read_me.1st) - Has a note about XGA

## Samples

- [BIRDS.XGA](http://cd.textfiles.com/geminiatari/FILES/FALCON/2_MACAWS/BIRDS.XGA)
- [DUCK.XGA](http://cd.textfiles.com/geminiatari/FILES/FALCON/DUCK/DUCK.XGA)
- [MARMOR01.XGA](http://cd.textfiles.com/atarilibrary/atari_cd07/GRAPHICS/PAINT/ESCPAINT.V02/EXAMPLE.XGA/MARMOR01.XGA)
- [zebrarah.xga](http://cd.textfiles.com/suzybatari2/picmanip/pic_r2z/suratxga/zebrarah.xga)
- [dexvert samples: xga](https://sembiance.com/fileFormatSamples/image/xga/)

## Original software

None recorded yet.

## Related formats

- [Falcon True Color](../f/falcon-true-color.md): the same pixels in another size

## Technical specification

Only the pixels, 16 bits each, from the top line down. RECOIL shows the 384x480 pictures with double width. From [RECOIL's `recoil.fu`, line 14793](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14793).

What the ArchiveTeam wiki says:

### Disambiguation

In the PC world, XGA (Extended Graphics Array) was one of the successors to VGA graphics. It probably does not have any relationship to Atari Falcon XGA.

### Format details

There are apparently at least two kinds of XGA image files:
- File size 153600, 320×240, 16 bits/pixel
- File size 368640, 384×480, 16 bits/pixel

Some XGA files may be compressed with [Pack-Ice](https://fileformats.archiveteam.org/wiki/Pack-Ice).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://cd.textfiles.com/crawlycrypt1/falcon/graphics/xga__tga/read_me.1st>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XGA_(Falcon)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 844
- [dexvert: `src/format/image/xga.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xga.js)
- [recoil: `recoil.fu` line 14793](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14793)
