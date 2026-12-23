---
id: apple-volume-label-image
name: "Apple volume label image"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Apple volume label image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["appleVolumeLabelImage"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Apple volume label image

Apple volume label image is a raster image format apparently associated with the MacOS boot loader.

It is a 16-color grayscale format. The height of the image must be exactly 12 pixels. Images are not compressed.

## How to recognise it

Names other tools give it: `deark: applevol`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: its source turns the pixel codes into greys |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoapplevol (write-only)
- [rEFIt](http://refit.sourceforge.net/) → vollabel.py
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [rEFIt document about volume labels](http://refit.sourceforge.net/info/vollabel.html)

## Samples

- <http://kanotix.acritox.com/files/mac/label.vollabel>
- [dexvert samples: appleVolumeLabelImage](https://sembiance.com/fileFormatSamples/image/appleVolumeLabelImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Apple_volume_label_image), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
