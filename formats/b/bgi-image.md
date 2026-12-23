---
id: bgi-image
name: "BGI image"
also_known_as: []
kinds: ["vector"]
extensions: ["bgi", "icn"]
mime_types: []
platforms: []
developers: []
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "BGI image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# BGI image

The [Borland Graphics Interface](https://fileformats.archiveteam.org/wiki/Borland_Graphics_Interface) (BGI) library contains `getimage()` and `putimage()` functions to save and load images. The images thus saved have a 4-byte header (two little-endian words giving the image's width and height) followed by the image data, in a form specific to the driver used. A 16-colour VGA image will contain four monochrome bitmaps for the four planes. These images, with a .ICN extension, are used as icons by [RIPscrip 1.x](../r/ripscrip-icon.md) and Counterpoint.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Turbo Pascal GetImage/PutImage format--a summary](http://www.verycomputer.com/12_66eccb758dc9a4f8_1.htm) - a message with reverse-engineered information about one BGI image format

## Samples

- <http://cd.textfiles.com/qasports/MINIGOLF/> → HOLE*.BGI
See also [RIPscrip Icon](../r/ripscrip-icon.md).

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BGI_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BGI_image), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
