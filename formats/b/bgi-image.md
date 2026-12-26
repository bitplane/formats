---
id: bgi-image
name: "BGI image"
also_known_as: ["Borland Graphics Interface image"]
kinds: ["vector"]
extensions: ["bgi", "icn", "bit"]
mime_types: []
platforms: ["DOS"]
developers: ["Borland"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "BGI image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# BGI image

The [Borland Graphics Interface](https://fileformats.archiveteam.org/wiki/Borland_Graphics_Interface) (BGI) library contains `getimage()` and `putimage()` functions to save and load images. The images thus saved have a 4-byte header (two little-endian words giving the image's width and height) followed by the image data, in a form specific to the driver used. A 16-colour VGA image will contain four monochrome bitmaps for the four planes. These images, with a .ICN extension, are used as icons by [RIPscrip 1.x](../r/ripscrip-icon.md) and Counterpoint.

## How to recognise it

There is no signature. The first four bytes are the width and the height, each less one.

## Versions and variants

The layout after the header depends on the driver, the part of the library that talks to the screen. Only the kind for 16 colours is described here.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c), module `ripicon`
- [File format of Borland BIT/bitmap saved via BGI API](http://aimstec.com/docs/Borland_BGI-BIT_file_format.pdf) by Arnoud Mulder, November 2026: the header, the order of the planes, the two spare bytes at the end, and files with several pictures of one size. It names `.bit` as the most used ending

### More links

- [Turbo Pascal GetImage/PutImage format--a summary](http://www.verycomputer.com/12_66eccb758dc9a4f8_1.htm) - a message with reverse-engineered information about one BGI image format (the site refuses automated readers; not checked)

## Samples

- [Four files](http://aimstec.com/docs/samples/BIT/) next to that description: three `.icn` and one `.bgi` with several pictures
- <http://cd.textfiles.com/qasports/MINIGOLF/> → HOLE*.BGI
See also [RIPscrip Icon](../r/ripscrip-icon.md).

## Original software

None recorded yet.

## Related formats

- [RIPscrip icon](../r/ripscrip-icon.md): the same layout

## Technical specification

From deark's source, for 16 colours. Two little-endian numbers of 2 bytes come first: the width less one and the height less one. Then come the rows from top to bottom. Each row has four parts, one for each bit plane, with 8 pixels per byte. Two bytes of unknown use end the picture. One file can hold several pictures.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Borland Graphics Interface](https://en.wikipedia.org/wiki/Borland_Graphics_Interface)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BGI_image), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [deark: `misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [File format of Borland BIT/bitmap saved via BGI API](http://aimstec.com/docs/Borland_BGI-BIT_file_format.pdf)
