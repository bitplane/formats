---
id: ybm
name: "YBM"
also_known_as: []
kinds: ["raster"]
extensions: ["bm"]
mime_types: []
platforms: []
developers: ["Bennet Yee"]
first_released: "<=1989"
date_basis: "sourced"
registry_ids:
  just_solve: "YBM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ybm"]
opened_by: "library"
status: researched
needs: []
---

# YBM

This article describes the uncompressed bi-level image format that is usually called something like Bennet Yee's face format, and sometimes YBM. It does not seem to have an official name. It is the format used by [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)'s ybmtopbm/pbmtoybm utilities, and is among the formats supported by the Fuzzy Pixmap library (`-B` option). It originated with utilities named "face" and "xbm", by Bennet Yee.

## How to recognise it

The Fuzzy Pixmap library suggests the file extension .bm.

Files begin with `0x21 0x21` (ASCII "`!!`").

Names other tools give it: `Bennet Yee's face format bitmap`, `deark: ybm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| deark | reads; no writing |
| netpbm ybmtopbm | reads; `pbmtoybm` writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [fbm-1.2.tgz](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz) - Fuzzy Pixmap Manipulation Library (see also [FBM image](../f/fbm-image.md))

## Documentation

None found. The layout comes from deark.

## Samples

- [dexvert samples: ybm](https://sembiance.com/fileFormatSamples/image/ybm/)

## Original software

None recorded yet.

## Related formats

- [FaceSaver](../f/facesaver.md): a different format that has sometimes been given the same name

## Technical specification

High byte first. After the signature come the width and the height, 16 bits each. The pixels follow, one bit each, in groups of 16. In each group the first pixel is the lowest bit. A set bit is black. From [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c).

What the ArchiveTeam wiki says:

### Disambiguation

The name "Bennet Yee's face format" has also been used (source: [faces.c](https://web.archive.org/web/20151028195012/http://ftp.andrew.cmu.edu/pub/AUIS/src/atk/image/faces.c) (archived copy): Example of FaceSaver being called "Bennet Yee's face format") when referring to [FaceSaver](../f/facesaver.md), a completely different format. This may or may not be an error.

### Format

Files have a 6-byte header, followed by the image data.

### Editors' notes

It would be nice to find copies of the "face" and "xbm" utilities. They are referenced in the man pages of old versions of Netpbm (source: [Old pbmtoybm man page](http://www.manpager.com/linux/man1/pbmtoybm.1.html) (dead link, no archived copy found)), which suggests that they were publicly available.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/YBM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/YBM), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 850
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/ybm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ybm.js)
