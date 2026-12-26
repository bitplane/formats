---
id: apple-volume-label-image
name: "Apple volume label image"
also_known_as: ["vollabel", "disk label"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Apple"]
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Apple volume label image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["appleVolumeLabelImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Apple volume label image

A small picture with the name of a disk. The menu that a Mac shows when it starts up, to choose a disk, shows this ready-made picture, which saves it from having to draw text.

## How to recognise it

The first byte is 1. Bytes 1 and 2 are the width and bytes 3 and 4 the height, which is always 12. The file is 5 bytes longer than width × 12. It has a fixed place and no extension.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: its source turns the pixel codes into greys |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoapplevol (write-only)
- [rEFIt](http://refit.sourceforge.net/) → vollabel.py
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [rEFIt: Volume labels](https://refit.sourceforge.net/info/vollabel.html), a full description

## Samples

- <http://kanotix.acritox.com/files/mac/label.vollabel>
- [dexvert samples: appleVolumeLabelImage](https://sembiance.com/fileFormatSamples/image/appleVolumeLabelImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From rEFIt's page. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | always 1 |
| 1 | 2 | width |
| 3 | 2 | height, always 12 |
| 5 | | pixels, one byte each, from the top left |

According to rEFIt, pixels are numbers in the standard Macintosh palette of 256 colours. Intel Macs show only the 16 greys. From white to black these are `00 F6 F7 2A F8 F9 55 FA FB 80 FC FD AB FE FF D6`.

## Open questions and notes

- The 16 numbers don't fit the [usual 256 colours of the Macintosh](../m/mac-icon-resources.md). There the greys have the numbers `00 F5 F6 2B F7 F8 56 F9 FA 81 FB FC AC FD FE FF`, so most of them are off by one. rEFIt doesn't explain this. deark gives the numbers of the label the grey levels `FF EE DD CC BB AA 99 88 77 66 55 44 33 22 11 00`, and says in its source that these may not be quite right.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Apple_volume_label_image), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [rEFIt: Volume labels](https://refit.sourceforge.net/info/vollabel.html)
