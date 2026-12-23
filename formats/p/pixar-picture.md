---
id: pixar-picture
name: "Pixar picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pxr", "pixar", "pic", "picio"]
mime_types: []
platforms: ["Pixar Image Computer"]
developers: ["Pixar"]
first_released: "~1986"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "Pixar picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pixarPicture"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# Pixar picture

Pixar picture is a raster image format associated with some Pixar products. It is also known as Pixar format, Pixar PIC, PXR, and possibly PICIO.

It is closely related to, and possibly identical to, [Lucasfilm picture](../l/lucasfilm-picture.md) format.

It is a moderately complex format, supporting tiled images, and various color types up to RGBA with 12 bits/sample.

## How to recognise it

Files begin with bytes `0x80 0xE8`.

Names other tools give it: `Pixar picture bitmap`, `image/x-pxr`.

Pillow looks for `80 E8 00 00`. The width is at offset 418 and the height at 416, low byte first.

## Versions and variants

Going by the wiki and Pillow, files differ in colour type (Pillow knows the plain 8-bit RGB code, 14 and 2) and in whether the picture is stored whole or in tiles. No dated versions were found.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads 8-bit RGB only, stored whole; no writing |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| Wolfram Language | says it fully imports and exports 8-bit RGB and grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)

## Documentation

### More links

- [Pixar Image Computer](https://en.wikipedia.org/wiki/Pixar_Image_Computer) - A workstation that apparently used this format
- [Wolfram: PXR](https://reference.wolfram.com/language/ref/format/PXR.html)
- [Pillow: `PixarImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PixarImagePlugin.py)

## Samples

- [dexvert samples: pixarPicture](https://sembiance.com/fileFormatSamples/image/pixarPicture/)

## Original software

- Adobe Photoshop 2.5 and 3.0 wrote the samples Pillow was based on.

## Related formats

- [Lucasfilm picture](../l/lucasfilm-picture.md): closely related, perhaps the same

## Technical specification

A 512-byte header, low byte first, with the size and colour type. In the files Pillow reads, the pixels start at offset 1024 and are not compressed. The tiled and packed kinds have not been described in an open source found here.

## Open questions and notes

- Pillow handles only plain 8-bit RGB
- its source says "to be continued" for the rest

## Sources

- Date: <https://en.wikipedia.org/wiki/Pixar_Image_Computer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixar_picture), CC0
- [dexvert: `src/format/image/pixarPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixarPicture.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 345
- [pillow: `src/PIL/PixarImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PixarImagePlugin.py)
- <https://reference.wolfram.com/language/ref/format/PXR.html>
