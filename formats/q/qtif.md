---
id: qtif
name: "QTIF"
also_known_as: ["QuickTime Image"]
kinds: ["raster"]
extensions: ["qif", "qtif"]
mime_types: []
platforms: []
developers: ["Apple"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1991"
registry_ids:
  just_solve: "QTIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["qtif"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# QTIF

One still picture stored in the way of Apple's QuickTime films. The picture itself can be packed with JPEG or any other method that QuickTime knows. The format is no longer used.

## How to recognise it

There is no sure sign. Most files have the text `idat` or `idsc` at offset 4. The extensions are `.qif` and `.qtif`. The type code on the Macintosh is `qtif`.

Names other tools give it: `QuickTime Image Format`, `Apple QuickTime image`, `image/x-quicktime`, `deark: qtif`, `QuickTime Image :qtif:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [abydos](http://snisurset.net/code/abydos/) | decodes JPEG, JPEG 2000, PNG, raw, animation, DV and H.263 pictures; its list says that some other kinds are missing |
| deark | takes out the stored picture |
| FFmpeg | used by dexvert to convert |
| [gdk-pixbuf](https://github.com/djdeath/gdk-pixbuf/blob/master/gdk-pixbuf/io-qtif.c), an old copy | has a reader |
| XnView | in its format list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QuickTime File Format](https://developer.apple.com/documentation/quicktime-file-format), Apple. The old appendix about this format now leads to the general page
- [`io-qtif.c`](https://github.com/djdeath/gdk-pixbuf/blob/master/gdk-pixbuf/io-qtif.c), gdk-pixbuf: source of a reader

## Samples

- [abydos testsuite](http://snisurset.net/download.php?d=abydos) → *.qtif
- Various QTIF files found on the web: <https://github.com/daeken/QtChaos/tree/master/Harnesses/Quicktime>, <http://www.digitalblast.net/N6307L/060506/old/>, <http://www.woodstove.com/pages/wssvr/palladianvr/> ([archived copy](https://web.archive.org/web/20151028211532/http://www.woodstove.com/pages/wssvr/palladianvr/)), <http://homepages.spa.umn.edu/~vainshte/Marinov/Photo/>
- [dexvert samples: qtif](https://sembiance.com/fileFormatSamples/image/qtif/)

## Original software

None recorded yet.

## Related formats

- [PICT](../p/pict.md): can hold a QuickTime picture too. deark makes `.qtif` files from those it cannot decode
- [QuickTime VR panorama](../q/quicktime-vr-panorama.md)

## Technical specification

The file is made of blocks, called atoms. Each has a length (4 bytes, big-endian) and four letters. `idsc` describes the picture and names the way of packing. `idat` has the packed picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/QuickTime>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QTIF), CC0
- [abydos' format list](http://snisurset.net/code/abydos/), line 215
- [dexvert: `src/format/image/qtif.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/qtif.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 382
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 678
- <https://github.com/djdeath/gdk-pixbuf/blob/master/gdk-pixbuf/io-qtif.c>
