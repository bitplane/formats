---
id: vbm-vdc-bitmap
name: "VBM (VDC BitMap)"
also_known_as: []
kinds: ["raster"]
extensions: ["vbm", "bm"]
mime_types: []
platforms: ["Commodore 128"]
developers: ["Craig Bruce"]
first_released: "<=1995"
date_basis: "sourced"
registry_ids:
  just_solve: "VBM (VDC BitMap)"
  pronom: ["fmt/1906"]
  wikidata: []
  loc: []
  dexvert: ["vbm"]
opened_by: "open tool"
status: researched
needs: []
---

# VBM (VDC BitMap)

One-colour pictures for the Commodore 128 and the Commodore 64, made by Craig Bruce for the ACE operating system. The name comes from the VDC, the chip that makes the 80-column picture of the C128.

## How to recognise it

Files start with `42 4D CB` (`BM` and `CB`), followed by the version, 2 or 3.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2 | not found | No packing; a set bit is black | [Craig Bruce](http://csbruce.com/cbm/postings/csc19950906-1.txt) |
| 3 | 1995 | Optional run-length packing and a comment; a set bit is white | as above |
| Any | not given | [fmt/1906](https://pronom.nationalarchives.gov.uk/fmt/1906) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| view64 | decodes the picture |
| RECOIL | decodes the picture: versions 2 and 3, one-colour |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [pbmtovbm](http://csbruce.com/cbm/ftp/unix/pbmtovbm.c)
- [viewers](https://www.zimmers.net/anonftp/pub/cbm/c128/graphics/viewers/vbm/index.html)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)

## Documentation

- [Description of the VBM file format](http://csbruce.com/cbm/postings/csc19950906-1.txt)

### More links

- [GoDot: VBM loader](https://web.archive.org/web/20151028181652/http://www.godot64.de/english/l_vbm.htm)
- [ACE](http://csbruce.com/cbm/ace/)

## Samples

- <http://csbruce.com/cbm/ftp/images/vbm/>
- [dexvert samples: vbm](https://sembiance.com/fileFormatSamples/image/vbm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the description by the format's author.

- After the 4 bytes of signature and version come the width and height, 2 bytes each, high byte first.
- In version 2 the pixels follow at once.
- In version 3, byte 8 says whether the pixels are packed. Bytes 9 to 13 are five marker codes chosen for the file: for any run, for a run of zeros, for a run of `FF`, for two zeros and for two `FF`. The first marker is followed by the byte to repeat and a count, the second and the third by a count alone, and the last two by nothing. Nothing is added to the count. All other bytes stand for themselves. The length of the comment, 2 bytes with the high byte first, is at 16, and the comment, in the Commodore's own character set, starts at 18.
- Rows go from top to bottom, 8 pixels to a byte, the highest bit on the left.

## Open questions and notes

- The author calls the change of black and white between the versions an "unfortunate blunder".

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VBM_(VDC_BitMap)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VBM_(VDC_BitMap)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 803
- [dexvert: `src/format/image/vbm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vbm.js)
- [recoil: `recoil.fu` line 10221](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10221)
- [Craig Bruce: the VBM file format](http://csbruce.com/cbm/postings/csc19950906-1.txt), 6 September 1995
