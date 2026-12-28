---
id: ios-cpbitmap
name: "iOS wallpaper (CPBitmap)"
also_known_as: ["CPBitmap", "LockBackground.cpbitmap", "HomeBackground.cpbitmap"]
kinds: ["raster"]
extensions: ["cpbitmap"]
mime_types: []
platforms: ["iOS"]
developers: ["Apple"]
first_released: "<=2011"
date_basis: "sourced limit: the year in which Simon Whitehead worked it out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# iOS wallpaper (CPBitmap)

The pictures behind the lock screen and the home screen of an iPhone or iPad. People meet these files in backups of their devices, under the names `LockBackground.cpbitmap` and `HomeBackground.cpbitmap`. Apple has never described the format.

## How to recognise it

The pixels start at once, so the start of the file says nothing. Near the end stands `bplist00`. How far from the end depends on the version of iOS: 70, 74 or 78 bytes have been seen.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cpbitmap.github.io](https://cpbitmap.github.io/about) | converts it to common formats in the browser; tested up to iOS 15; open source |
| [cpbitmap-to-png](https://github.com/hthetiot/cpbitmap-to-png) | command line tool for Node.js |
| [cpbitmap2image.py](https://gist.github.com/sfan5/8280735) | script from 2014; its second part makes such files from other pictures |

## Documentation

- [About the converter](https://cpbitmap.github.io/about): what the files are and where they are in a backup
- [Script by sfan5](https://gist.github.com/sfan5/8280735), with corrections for later versions in the comments
- [Script by danielsharvey](https://gist.github.com/danielsharvey/929a525712a2b89ebb561226cc32f3e7)
- [`README.md` of cpbitmap-to-png](https://github.com/hthetiot/cpbitmap-to-png/blob/d2bbf3a6a23de32c32a0fdbd5f632071cbcc236e/README.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): another picture format that iOS uses in a form of its own

## Technical specification

From the scripts, which were made by trying. The pixels stand from the start of the file, row by row from the top, 4 bytes each: blue, green, red, alpha. There is no compression.

The size of the picture stands near the end: 20 bytes before the end the width, 16 bytes before it the height, both little-endian. The older script reads them as 16-bit numbers with two bytes between them, the newer one as 32-bit numbers.

Before that stands a short binary property list, which starts with `bplist00`.

Files of iOS 12 and other late versions fill up each row to a multiple of 16 pixels. If a converter doesn't know this, the picture comes out slanted.

## Open questions and notes

- The converter asks for the version of iOS because the filling of the rows can't be seen in the file itself.

## Sources

- Date: [`README.md` of the converter](https://github.com/cpbitmap/cpbitmap.github.io/blob/d2b43c98fafbddfd9e3f22208f5f3642398248a7/README.md)
- [About the converter](https://cpbitmap.github.io/about)
- [Script by sfan5](https://gist.github.com/sfan5/8280735)
- [Script by danielsharvey](https://gist.github.com/danielsharvey/929a525712a2b89ebb561226cc32f3e7)
- [`README.md` of cpbitmap-to-png](https://github.com/hthetiot/cpbitmap-to-png/blob/d2bbf3a6a23de32c32a0fdbd5f632071cbcc236e/README.md)
