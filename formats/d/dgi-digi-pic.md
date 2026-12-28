---
id: dgi-digi-pic
name: "DGI (Digi-Pic)"
also_known_as: []
kinds: ["raster"]
extensions: ["dgi"]
mime_types: []
platforms: ["DOS"]
developers: ["Basi Angulo", "Dion Kraft"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DGI (Digi-Pic)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dgi"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# DGI (Digi-Pic)

DGI is a raster graphics format associated with Digi-Pic.

Digi-Pic is sort of a PC graphics software tech demo. It was created by Basi Angulo and Dion Kraft.

There were apparently at least two Digi-Pic releases. DGI format is associated with the second release.

## How to recognise it

Bytes `01 04 00 00 00 00 00 00` appear at offset 32000. The file size is normally exactly 64008 bytes.

Names other tools give it: `Digi-Pic 2`, `deark: dgi`.

## Versions and variants

The wiki knows two Digi-Pic releases; only the second used DGI. No versions of the file are known.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: puts the four interlaced quarters together at 640 by 400 with the CGA palette |
| [Turbo DiGI](http://cd.textfiles.com/carousel344/003/TURBODGI.ZIP), [CGADGI](http://cd.textfiles.com/carousel344/015/CGADGI.ZIP), EGADGI, DGIWIND | old DOS viewers |
| [DGIMAC.EXE](http://cd.textfiles.com/carousel344/003/CONV125.ZIP) | old DOS converter to MacPaint |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Area code 213 BBS list](http://bbslist.textfiles.com/213/) - Has some information from Dion Kraft.
- [tp12.zip](http://cd.textfiles.com/internetconnection/graphics/tp12.zip) - A printing utility related to Digi-Pic

## Samples

- [TIPS.ZIP](http://cd.textfiles.com/carousel344/026/TIPS.ZIP) → TIPS.DGI (NSFW)
- [ATLANTA](http://cd.textfiles.com/microhaus/mhblackbox2/GIFS/ATLANTA.ZIP) (NSFW)
- [POOLTIME](http://cd.textfiles.com/microhaus/mhblackbox2/GIFS/POOLTIME.ZIP) (NSFW)
- [TRAVELER](http://cd.textfiles.com/microhaus/mhblackbox2/GIFS/TRAVELER.ZIP)
- [dexvert samples: dgi](https://sembiance.com/fileFormatSamples/image/dgi/)

## Original software

None found. In December 2026 archive.org was searched for "Digi-Pic" and its authors, and one web search was made. The [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DGI_%28Digi-Pic%29) names no download of the program.

## Related formats

None recorded yet.

## Technical specification

No header. 2 bits per pixel, four pixels to a byte. The only marker is the 8 bytes in the middle of the file.

What the ArchiveTeam wiki says:

### Format details

Images are 640×400 pixels, 2 bits per pixel. The image is stored as four 320×200 images, each of which is interlaced. File size is 64008 bytes. The 8 extra bytes are located at offset 32000. The four images are top left, top right, bottom left and bottom right. In each, the 100 even rows come first and then the 100 odd rows, 80 bytes per row. The leftmost pixel is in the highest bits.

It's not clear if there's a canonical color scheme, but Turbo DiGI uses the CGA black/green/red/brown palette. DGIMAC.EXE converts .DGI images into monochrome by ignoring every second bit of image.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DGI_(Digi-Pic)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DGI_(Digi-Pic)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [dexvert: `src/format/image/dgi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dgi.js)
