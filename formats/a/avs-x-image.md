---
id: avs-x-image
name: "AVS X image"
also_known_as: []
kinds: ["raster"]
extensions: ["x", "avs", "mbfavs"]
mime_types: []
platforms: []
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "AVS X image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["avsx"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# AVS X image

AVS X image (or Stardent AVS X image) is a simple raster image file format. It stores uncompressed RGBA images. AVS undoubtedly stands for Application Visualization System.

## How to recognise it

Names other tools give it: `Stardent AVS X image :avs:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads and writes |
| netpbm avstopam | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| x2tga | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "AVS")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) (starting with version 10.50): pamtoavs, avstopam
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [AVS Image Format](http://paulbourke.net/dataformats/avs_x/)

## Samples

- [AVS Image Format](http://paulbourke.net/dataformats/avs_x/) → [mandrill.x.gz](http://paulbourke.net/dataformats/avs_x/mandrill.x.gz) [Ed. note: This file may be bogus.]
- [dexvert samples: avsx](https://sembiance.com/fileFormatSamples/image/avsx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have an 8-byte header containing the width and height, followed by the pixel data.

### Editors' notes

The coding of the alpha samples is unknown to us. In the mandrill.x.gz sample file, the alpha samples are all 0, implying that 0 means opaque. But the applications we've looked at all think that 0 means transparent.

There might be some information buried in [these documents](http://bitsavers.informatik.uni-stuttgart.de/pdf/stardent/).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVS_X_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/avsx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avsx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 427
