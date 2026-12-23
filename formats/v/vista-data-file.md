---
id: vista-data-file
name: "Vista data file"
also_known_as: []
kinds: ["raster"]
extensions: ["v", "vp"]
mime_types: []
platforms: []
developers: []
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Vista data file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Vista data file

Vista is a computer vision toolkit for [X-Windows](https://fileformats.archiveteam.org/wiki/X_Window_System), developed by Art Pope and David Lowe at the University of British Columbia. It has two native file formats:
- Vfile - Vista data file format (.v)
- Vplain - Vista plain file format for images (.vp)

Vfile has a plain text header, followed by binary data. It may store an image, or other data.

Vplain is a plain text format that stores a raster image.

Vista appears to be related in some way to the MIA medical image processing toolkit.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libvistaio (C, open source, Debian package) | decodes the picture: the original UBC Vista reading code, split out; VistaIOReadImages reads the images in a .v file |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [vista-2.0.tar.gz](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/vista/vista-2.0.tar.gz)
- <http://sourceforge.net/projects/mia/files/vista/>

## Documentation

- [vista-2.0.tar.gz](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/vista/vista-2.0.tar.gz) → man/man5/Vfile.man, man/man5/Vplain.man

- Notes: file format page of the Vista library

### More links

- [Vista Home Page](http://www.cs.ubc.ca/nest/lci/vista/vista.html)
- [MIA](http://mia.sourceforge.net/index.html)

## Samples

- [vista-2.0.tar.gz](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/vista/vista-2.0.tar.gz) → data/

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Vista_data_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Vista_data_file), CC0
- <https://github.com/gerddie/vistaio>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 462
- <https://cs.ubc.ca/labs/lci/vista/file.html>
