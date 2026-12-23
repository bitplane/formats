---
id: qtif
name: "QTIF"
also_known_as: []
kinds: ["raster"]
extensions: ["qif", "qtif"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1991"
registry_ids:
  just_solve: "QTIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["qtif"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# QTIF

QTIF (QuickTime Image Format) is a now-deprecated container format for still images from a [QuickTime](https://fileformats.archiveteam.org/wiki/QuickTime) video. It consists of a description section and an image data section. The image data may be of various formats, including [JPEG](../j/jpeg.md). The "native" parts of this format use [big-endian](https://fileformats.archiveteam.org/wiki/Endianness) byte order, though the image data part may use a different endianness depending on that format's standards.

.qif is the recommended file extension, though .qtif can also be found. The MacOS file type identifier is 'qtif'.

## How to recognise it

There's no simple way to reliably identify a QTIF file, but most of them have "`idat`" or "`idsc`" at offset 4.

Names other tools give it: `QuickTime Image Format`, `Apple QuickTime image`, `image/x-quicktime`, `deark: qtif`, `QuickTime Image :qtif:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: JPEG, JPEG 2000, PNG, raw, animation, DV and H.263 kinds; the list says some other kinds are missing |
| FFmpeg | separate converter |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [Source code for reading QTIF data](https://github.com/djdeath/gdk-pixbuf/blob/master/gdk-pixbuf/io-qtif.c)
- [Apple QuickTime Player QTIF File Remote Code Execution Vulnerability](http://tools.cisco.com/security/center/viewAlert.x?alertId=29434)
- [Where did .qtif export go?](https://discussions.apple.com/thread/438505?start=0&tstart=0)

## Samples

- [abydos testsuite](http://snisurset.net/download.php?d=abydos) → *.qtif
- Various QTIF files found on the web: <https://github.com/daeken/QtChaos/tree/master/Harnesses/Quicktime>, <http://www.digitalblast.net/N6307L/060506/old/>, <http://www.woodstove.com/pages/wssvr/palladianvr/>, <http://homepages.spa.umn.edu/~vainshte/Marinov/Photo/>
- [dexvert samples: qtif](https://sembiance.com/fileFormatSamples/image/qtif/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format description

- [Format description in Apple developer site](https://developer.apple.com/library/mac/documentation/QuickTime/QTFF/QTFFAppenA/QTFFAppenA.html)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/QuickTime>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QTIF), CC0
- [abydos' format list](http://snisurset.net/code/abydos/), line 215 line 215
- [dexvert: `src/format/image/qtif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/qtif.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 382
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 678
