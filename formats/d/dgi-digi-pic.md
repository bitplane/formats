---
id: dgi-digi-pic
name: "DGI (Digi-Pic)"
also_known_as: []
kinds: ["raster"]
extensions: ["dgi"]
mime_types: []
platforms: []
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DGI (Digi-Pic)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dgi"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DGI (Digi-Pic)

DGI is a raster graphics format associated with Digi-Pic.

Digi-Pic is sort of a PC graphics software tech demo. It was created by Basi Angulo and Dion Kraft.

There were apparently at least two Digi-Pic releases. DGI format is associated with the second release.

## How to recognise it

Bytes `01 04 00 00 00 00 00 00` appear at offset 32000. The file size is normally exactly 64008 bytes.

Names other tools give it: `Digi-Pic 2`, `deark: dgi`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: puts the four interlaced quadrants together at 640 x 400 with the CGA palette |
| dgiwind (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [TURBODGI.ZIP](http://cd.textfiles.com/carousel344/003/TURBODGI.ZIP): Turbo DiGI Vision Display Utility, a viewer for DOS by Basi Angulo
- [CGADGI.ZIP](http://cd.textfiles.com/carousel344/015/CGADGI.ZIP): Viewer for DOS
- <https://archive.org/details/shareware-grab-bag> → Shareware_Grab_Bag_1988.zip → 008/egadgi.arc:  Viewer for DOS
- [CONV125.ZIP](http://cd.textfiles.com/carousel344/003/CONV125.ZIP) → DGIMAC.EXE: MS-DOS utility to convert DGI to [MacPaint](../m/macpaint.md) format
- [deark](https://entropymine.com/deark/)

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

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Images are 640×400 pixels, 2 bits per pixel. The image is stored as four 320×200 images, each of which is interlaced. File size is 64008 bytes. The 8 extra bytes are located at offset 32000.

It's not clear if there's a canonical color scheme, but Turbo DiGI uses the CGA black/green/red/brown palette. DGIMAC.EXE converts .DGI images into monochrome by ignoring every second bit of image.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DGI_(Digi-Pic)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DGI_(Digi-Pic)), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [dexvert: `src/format/image/dgi.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dgi.js)
