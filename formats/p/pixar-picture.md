---
id: pixar-picture
name: "Pixar picture"
also_known_as: []
kinds: ["raster"]
extensions: ["pxr", "pixar", "pic", "picio"]
mime_types: []
platforms: []
developers: []
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Pixar picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pixarPicture"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Pixar picture

Pixar picture is a raster image format associated with some Pixar products. It is also known as Pixar format, Pixar PIC, PXR, and possibly PICIO.

It is closely related to, and possibly identical to, [Lucasfilm picture](../l/lucasfilm-picture.md) format.

It is a moderately complex format, supporting tiled images, and various color types up to RGBA with 12 bits/sample.

## How to recognise it

Files begin with bytes `0x80 0xE8`.

Names other tools give it: `Pixar picture bitmap`, `image/x-pxr`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [SDSC Image Tools](ftp://ftp.sdsc.edu/pub/sdsc/graphics/imtools/)
- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)

## Documentation

### More links

- [Pixar Image Computer](https://en.wikipedia.org/wiki/Pixar_Image_Computer) - A workstation that apparently used this format

## Samples

- [dexvert samples: pixarPicture](https://sembiance.com/fileFormatSamples/image/pixarPicture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Pillow handles only plain 8-bit RGB
- its source says "to be continued" for the rest

## Sources

- Date: <https://en.wikipedia.org/wiki/Pixar_Image_Computer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixar_picture), CC0
- [dexvert: `src/format/image/pixarPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pixarPicture.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 345
- [pillow: `src/PIL/PixarImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PixarImagePlugin.py)
