---
id: dr-halo-cut
name: "Dr. Halo CUT"
also_known_as: []
kinds: ["raster"]
extensions: ["cut"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "Dr. Halo CUT"
  pronom: ["x-fmt/316"]
  wikidata: ["Q28205948"]
  loc: []
  dexvert: ["drHalo"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Dr. Halo CUT

Dr. Halo CUT is a clipping format associated with the Dr. Halo line of raster image editing software for DOS. For more information about the software and its other formats, refer to [Dr. Halo PIC](../d/dr-halo-pic.md).

## How to recognise it

There's no easy way to identify a CUT file, from its contents. The bytes at offset 4 and 5 should be `0x00`, but that's not very helpful.

Checking that the width and height fields are sane could help screen out some files, but note that legitimate CUT files can be quite large. For one thing, up to 2400×3150 pixels is possible using the virtual page feature in Dr. Halo II (CGA modes).

Names other tools give it: `Dr. Halo device dependent bitmap`, `Dr. Halo Palette`, `deark: drhalo`, `Dr Halo :cut:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Dr Halo Bitmap | not given | [x-fmt/316](https://pronom.nationalarchives.gov.uk/x-fmt/316) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| deark | decodes the picture |
| RECOIL | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| hiJaakExpress (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "CUT")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) (read/write)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- Dr. Halo: Refer to [Dr. Halo PIC](../d/dr-halo-pic.md).

## Documentation

- [Dr. Halo File Format Summary](https://www.fileformat.info/format/drhalo/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Picture format docs (of a number of formats including this one)](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)

### More links

- <https://web.archive.org/web/20191231015527/http://whatis.rest7.com/how-to-open-cut-file>

## Samples

- <http://cd.textfiles.com/fantaziasampler/CLIPART/CUT/>
- [Game Empire Shareware Demo Disc](https://archive.org/details/GamesEmp) → SOFT/NEW/PRO7/*.CUT
- <http://cd.textfiles.com/librisbritannia/GRAPHICS/CLIPDRHA/> ...
- [dexvert samples: drHalo](https://sembiance.com/fileFormatSamples/image/drHalo/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

CUT is a raster image format with 8 bits per pixel, compressed with [run-length encoding](https://fileformats.archiveteam.org/wiki/run-length_encoding).

To load a CUT file in Dr. Halo III (and presumably other versions):
- Right-click the scissors icon. A dialog box will open.
- Type the filename, or left-click the "?" icon to select it from a list.
- Left-click the diskette icon with the arrow pointing up.
- The dialog box will close. Move the mouse to choose where to paste the image. Left-click when ready.

Unlike [PIC](../d/dr-halo-pic.md), CUT can be said to be "device independent", in that there's a universal way to decode the pixel values. Unfortunately, CUT does not contain information about what colors those values map to. Only bi-level or grayscale CUT files are reasonably portable. A CUT file could have a companion [PAL file](https://fileformats.archiveteam.org/wiki/Dr._Halo_PAL) to supply color information, though this "CUT+PAL" format is not handled automatically by the Dr. Halo software.

Assuming a PAL file is not present or not supported, it seems that the usual practice is to interpret the image as grayscale, with black=0. But different viewers use different logic for guessing the code that should be interpreted as white.

## Open questions and notes

- reads the separate .pal file if it is beside the picture, otherwise shows grey

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Dr._Halo_CUT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Dr._Halo_CUT), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 222
- [dexvert: `src/format/image/drHalo.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drHalo.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 126
- [im: `coders/cut.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/cut.c)
