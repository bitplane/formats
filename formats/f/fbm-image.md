---
id: fbm-image
name: "FBM image"
also_known_as: []
kinds: ["raster"]
extensions: ["fbm", "cbm"]
mime_types: []
platforms: []
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "FBM image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fuzzyBitmap"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# FBM image

FBM image (also called Fuzzy Bitmap or Fuzzy Pixmap) is a raster image file format associated with the Fuzzy Pixmap Manipulation Library. It supports a variety of color formats, including truecolor, grayscale, and palette color.

## How to recognise it

Files begin with the ASCII signature "`%bitmap`", followed by a NUL byte (`0x00`).

Names other tools give it: `Fuzzy Bitmap`, `FBM image data`, `Fuzzy Bitmap :fbm:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| fbm2tga | decodes the picture: part of the format's own open-source tool kit (fbm-1.2) |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [fbm-1.2.tgz](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [fbm-1.2.tgz](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz) → fbm.h defines the header format (search for "fbm_filehdr_struct")

## Samples

- [dexvert samples: fuzzyBitmap](https://sembiance.com/fileFormatSamples/image/fuzzyBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

FBM files have a 256-byte header, composed of fixed-length ASCII text fields.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FBM_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FBM_image), CC0
- `sources/p3/misc/fbm.html` (survey file; public link needed)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 167
