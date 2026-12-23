---
id: fbm-image
name: "FBM image"
also_known_as: []
kinds: ["raster"]
extensions: ["fbm", "cbm"]
mime_types: []
platforms: ["Unix"]
developers: ["Michael Mauldin"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "FBM image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fuzzyBitmap"]
opened_by: "open tool"
status: researched
needs: []
---

# FBM image

FBM image (also called Fuzzy Bitmap or Fuzzy Pixmap) is a raster image file format associated with the Fuzzy Pixmap Manipulation Library. It supports a variety of color formats, including truecolor, grayscale, and palette color.

## How to recognise it

Files begin with the ASCII signature "`%bitmap`", followed by a NUL byte (`0x00`).

Names other tools give it: `Fuzzy Bitmap`, `FBM image data`, `Fuzzy Bitmap :fbm:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [fbm 1.2](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz) | the format's own open source tools |
| XnView | named in its format list, depth unknown |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fbm-1.2.tgz](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz) → fbm.h defines the header format (search for "fbm_filehdr_struct")

## Samples

- [dexvert samples: fuzzyBitmap](https://sembiance.com/fileFormatSamples/image/fuzzyBitmap/)

## Original software

- [fbm-1.2.tgz](http://ibiblio.org/pub/linux/apps/graphics/convert/fbm-1.2.tgz), Unix, source code; reads and writes the format

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

FBM files have a 256-byte header, composed of fixed-length ASCII text fields.

PNGCrushCS, checked by its author against one real file, gives the fields: `%bitmap`, width, height, number of colour channels, bits, the length of a line, a channel and the palette, the shape of a pixel, and a title from offset 96. The palette and pixels follow, one channel after the other, with the bottom line first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FBM_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FBM_image), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 167
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fuzzy Bitmap)
- [PNGCrushCS: `FbmHeader.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fbm/FbmHeader.cs)
