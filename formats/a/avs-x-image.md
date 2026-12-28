---
id: avs-x-image
name: "AVS X image"
also_known_as: ["AVS", "Stardent AVS X"]
kinds: ["raster"]
extensions: ["x", "avs", "mbfavs"]
mime_types: []
platforms: []
developers: ["Stardent"]
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1988"
registry_ids:
  just_solve: "AVS X image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["avsx"]
opened_by: "library"
status: researched
needs: ["date"]
---

# AVS X image

A simple file for one colour picture with transparency, not packed. It comes from AVS (Application Visualization System), a program for showing scientific data.

## How to recognise it

There is no signature. The size of the file is width × height × 4 + 8. The usual extension is `.x`; `.avs` is also used.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads and writes |
| netpbm avstopam | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| x2tga | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [Paul Bourke: AVS image format](https://paulbourke.net/dataformats/avs_x/), 2001, with code in C

## Samples

- [AVS Image Format](http://paulbourke.net/dataformats/avs_x/) → [mandrill.x.gz](http://paulbourke.net/dataformats/avs_x/mandrill.x.gz) [Ed. note: This file may be bogus.]
- [dexvert samples: avsx](https://sembiance.com/fileFormatSamples/image/avsx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Paul Bourke's page. The width and the height come first, 4 bytes each, big-endian. Then come the pixels from the top left: transparency, red, green and blue, one byte each.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AVS_X_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/avsx.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/avsx.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 427
- [Paul Bourke: AVS image format](https://paulbourke.net/dataformats/avs_x/)
