---
id: corel-photo-paint-image
name: "Corel Photo-Paint image"
also_known_as: ["CPT"]
kinds: ["raster"]
extensions: ["cpt"]
mime_types: []
platforms: []
developers: ["Corel"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Corel Photo-Paint image"
  pronom: ["x-fmt/144"]
  wikidata: []
  loc: []
  dexvert: ["corelPhotoPaint"]
opened_by: "AI-written decoder only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# Corel Photo-Paint image

Pictures from Corel Photo-Paint, a program for editing photos. A file keeps the layers, which Corel calls objects, with their masks and transparent parts.

## How to recognise it

The files start with `CPT7FILE`, `CPT8FILE` or `CPT9FILE`. Files of version 6 look like [TIFF](../t/tiff.md) files.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 6 | not found | From Photo-Paint 6; a kind of TIFF file | [draft description](https://web.archive.org/web/20151028103812/http://blog.argasinski.eu/wp-content/uploads/2011/08/cpt-specification-0.01.pdf) |
| 7 | not found | From Photo-Paint 7 and 8; a new layout | as above, [x-fmt/144](https://pronom.nationalarchives.gov.uk/x-fmt/144) |
| 8 | not found | From Photo-Paint 8, for some pictures | as above |
| 9 | not found | From Photo-Paint 9 and later; colour profiles and text in Unicode | as above |

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture: marked "Vibe coded by Claude"; opens CPT7FILE and CPT9FILE with the values 1, 5, 6, 10 and 14 at byte 8; notes claim an average 99.0% match on 74 files, so not exact |
| XnView | named in its format list, depth unknown |
| Chasys Draw IES (freeware, closed) | named in its format list, depth unknown: its author worked out CPT7, CPT8 and CPT9 from files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CPT file format specification, draft 0.01](https://web.archive.org/web/20151028103812/http://blog.argasinski.eu/wp-content/uploads/2011/08/cpt-specification-0.01.pdf) (2011), archived copy; the site's own link no longer works. It is not by Corel, and does not explain the packing
- [PRONOM: x-fmt/144](https://pronom.nationalarchives.gov.uk/x-fmt/144)
- [Corel: exporting from Photo-Paint](https://product.corel.com/help/PHOTO-PAINT/540227992/Main/EN/Documentation/Corel-PHOTO-PAINT-Exporting-images-to-other-file-formats.html)
### More links
- [Corel Photo-Paint](https://en.wikipedia.org/wiki/Corel_Photo-Paint) on Wikipedia

## Samples

- [Gallery 3 Software and CPT samples in directory IMGLISTS](https://archive.org/details/cg1000000disk01)
- [dexvert samples: corelPhotoPaint](https://sembiance.com/fileFormatSamples/image/corelPhotoPaint/)

## Original software

- [Photo-Paint 8](https://archive.org/details/pp8images), for Windows 95
- By Corel's help, Photo-Paint can also save TIFF, PNG and PSD, among others

## Related formats

- [Photoshop](../p/psd.md): serves the same purpose
- [TIFF](../t/tiff.md): what version 6 is based on
- [Corel Photo House](../c/corel-photo-house.md): Corel's smaller photo editor

## Technical specification

From the 2011 draft, for versions 7 to 9. The file starts with a header of 256 bytes, which has the signature, the way colours are stored, the resolution and the place of a list. Then may come a colour profile and a comment. The list says where each picture block starts, and the blocks follow.

The draft gives these numbers for the colours: 1 is RGB, 3 CMYK, 5 grey, 6 black and white, 10 a palette, 11 Lab, 12 RGB with 48 bits, and 14 grey with 16 bits.

## Open questions and notes

- The program is from 1992, by Wikipedia. The draft only knows the format from Photo-Paint 6 on.
- The only open reader is dexvert's AI-written one. Its notes call the number at byte 8 a version, while the draft calls it the kind of colours. Going by its source, it refuses CMYK, Lab and 48-bit pictures and files marked `CPT8FILE`.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Corel_Photo-Paint_image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Photo-Paint_image), CC0
- [dexvert: `bin/vibe2png/corelPhotoPaint/corelPhotoPaint-spec.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/corelPhotoPaint/corelPhotoPaint-spec.txt)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 103
- <https://www.neowin.net/software/chasys-draw-ies-45801/>
- <https://web.archive.org/web/2015/http://blog.argasinski.eu/wp-content/uploads/2011/08/cpt-specification-0.01.pdf>
- <http://justsolve.archiveteam.org/wiki/Corel_Photo-Paint_image>
- <https://archive.org/details/pp8images>
- <https://product.corel.com/help/PHOTO-PAINT/540227992/Main/EN/Documentation/Corel-PHOTO-PAINT-Exporting-images-to-other-file-formats.html>
- [dexvert: `bin/vibe2png/corelPhotoPaint/corelPhotoPaint.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/corelPhotoPaint/corelPhotoPaint.py)
