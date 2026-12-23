---
id: vbm-vdc-bitmap
name: "VBM (VDC BitMap)"
also_known_as: []
kinds: ["raster"]
extensions: ["vbm", "bm"]
mime_types: []
platforms: ["Commodore 128"]
developers: []
first_released: "<=1995"
date_basis: "sourced"
registry_ids:
  just_solve: "VBM (VDC BitMap)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vbm"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# VBM (VDC BitMap)

VBM (VDC BitMap) is a bi-level raster image format associated with the ACE operating system for Commodore 64 and 128 computers. It was developed by Craig Bruce.

## How to recognise it

VBM files begin with a signature of `'B' 'M' 0xCB`, followed by a 1-byte version number that is probably always either `0x02` or `0x03`. Note the similarity to the unrelated [Windows BMP](../b/bmp.md) format.

Names other tools give it: `VDC BitMap`, `deark: vbm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: versions 2 and 3, one-colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [pbmtovbm](http://csbruce.com/cbm/ftp/unix/pbmtovbm.c)
- [viewers](https://www.zimmers.net/anonftp/pub/cbm/c128/graphics/viewers/vbm/index.html)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [deark](https://entropymine.com/deark/)

## Documentation

- [Description of the VBM file format](http://csbruce.com/cbm/postings/csc19950906-1.txt)

### More links

- [GoDot: VBM loader](http://www.godot64.de/english/l_vbm.htm)
- [ACE](http://csbruce.com/cbm/ace/)

## Samples

- <http://csbruce.com/cbm/ftp/images/vbm/>
- <http://www.commodore.ca/manuals/funet/cbm/c128/graphics/viewers/vbm/index-t.html>
- [dexvert samples: vbm](https://sembiance.com/fileFormatSamples/image/vbm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VBM_(VDC_BitMap)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VBM_(VDC_BitMap)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 803
- [dexvert: `src/format/image/vbm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vbm.js)
- [recoil: `recoil.fu` line 10221](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10221)
