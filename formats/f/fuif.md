---
id: fuif
name: "FUIF"
also_known_as: []
kinds: ["raster"]
extensions: ["fuif"]
mime_types: []
platforms: []
developers: ["Jon Sneyers", "Cloudinary"]
first_released: "2018"
date_basis: "sourced"
registry_ids:
  just_solve: "FUIF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# FUIF

FUIF (Free Universal Image Format) is a picture format by Jon Sneyers of Cloudinary. A file can be cut short and still give a smaller version of the picture. It was never finished: its ideas went into [JPEG XL](../j/jpeg-xl.md).

## How to recognise it

Files begin with `FUIF`, or with `FUAF` if they have several frames (TrID).

## Versions and variants

The format was never fixed. Its author warned that files would probably not open in later versions.

## What opens it

| Program | What it does |
|---|---|
| [fuif](https://github.com/cloudinary/fuif) (C++) | the makers' own program: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Introducing FUIF: Responsive Images by Design](https://cloudinary.com/blog/introducing_fuif_responsive_images_by_design)
- [FUIF: Why Do We Need a New Image File Format?](https://cloudinary.com/blog/fuif_why_do_we_need_a_new_image_file_format)
- [FUIF: Yet another image format?](https://madfileformatscience.garymcgath.com/2019/01/08/fuif/)

## Samples

None recorded yet.

## Original software

- [fuif](https://github.com/cloudinary/fuif), source code

## Related formats

- [FLIF](../f/flif.md): an earlier format by the same author
- [JPEG XL](../j/jpeg-xl.md): what it became

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FUIF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FUIF), CC0
- <https://github.com/cloudinary/fuif>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Free Universal Image Format bitmap)
