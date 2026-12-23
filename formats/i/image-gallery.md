---
id: image-gallery
name: "Image Gallery (Alchemy Mindworks)"
also_known_as: []
kinds: ["raster"]
extensions: ["gal"]
mime_types: []
platforms: ["DOS"]
developers: ["Alchemy Mindworks"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Image Gallery (Alchemy Mindworks)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Image Gallery (Alchemy Mindworks)

Image Gallery is an image cataloging application for DOS, developed by Alchemy Mindworks. Its native Gallery (.GAL) file format contains image thumbnails, and other metadata including comments, keywords, and the original file location.

Thumbnails may be monochrome (bi-level), grayscale, or color. Support for color was introduced in version 1.1e.

## How to recognise it

GAL files start with ASCII "`ALCHGLRY`".

## Versions and variants

The file says which kind of small picture it holds: black and white, grey or colour. Colour came with version 1.1e of the program (ArchiveTeam wiki).

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the small pictures |
| Image Gallery | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [GALLRY.ZIP](http://cd.textfiles.com/gifgalaxy/PIC/GIFPROG/GALLRY.ZIP) → EXAMPLE*.GAL
- <http://cd.textfiles.com/gifgalaxy/IMAGGALL/>
- [dexvert samples: alchemyMindworksGallery](https://sembiance.com/fileFormatSamples/archive/alchemyMindworksGallery/)

## Original software

- Image Gallery
  - 1.0a: [GALLRY.ZIP](http://cd.textfiles.com/somuch/smsharew2/CLIPART/GALLRY.ZIP)
  - 1.0b: [DOSmate Silver](https://archive.org/details/dm_sil) → dm_sil/GRAPHICS/IMAGAL.ZIP
  - 1.1a: [GALLRY.ZIP](http://cd.textfiles.com/nightowl/nopv08/036A/GALLRY.ZIP)
  - 1.1d: [Computer Supermarket](https://archive.org/details/computer-supermarket) → DRAWING/GALLRY11.ZIP
  - 1.1e: [GALLRY.ZIP](http://cd.textfiles.com/gifgalaxy/PIC/GIFPROG/GALLRY.ZIP)
- [deark](https://entropymine.com/deark/)

## Related formats

- [Graphic Workshop Thumbnail](../g/graphic-workshop-thumbnail.md): by the same makers

## Technical specification

From deark: little-endian. `ALCHGLRY`, the number of pictures at offset 73, their kind at offset 75, and the length of each entry at offset 87. The entries have equal length. Each has a small picture, the names of the file and other notes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Image_Gallery_(Alchemy_Mindworks)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Gallery_(Alchemy_Mindworks)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `modules/gws.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/gws.c)
