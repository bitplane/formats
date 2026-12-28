---
id: vista-data-file
name: "Vista data file"
also_known_as: []
kinds: ["raster"]
extensions: ["v", "vp"]
mime_types: []
platforms: ["Unix"]
developers: ["University of British Columbia"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Vista data file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "original software"]
---

# Vista data file

Two formats from Vista, a computer vision toolkit for the X Window System by Art Pope and David Lowe at the University of British Columbia. `Vfile` (`.v`) can hold pictures, edges and other objects together. `Vplain` (`.vp`) holds one picture as plain text.

## How to recognise it

`.v` files start with the text `V-data 2 {`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libvistaio (C, open source; in Debian) | the reading and writing part of the original Vista library, taken out for use on its own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Vista: data file format](https://www.cs.ubc.ca/labs/lci/vista/file.html)
- [vista-2.0.tar.gz](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/vista/vista-2.0.tar.gz) → man/man5/Vfile.man, man/man5/Vplain.man

- Notes: file format page of the Vista library

### More links

- [Vista Home Page](http://www.cs.ubc.ca/nest/lci/vista/vista.html)
- [MIA](http://mia.sourceforge.net/index.html)

## Samples

- [vista-2.0.tar.gz](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/vista/vista-2.0.tar.gz) → data/

## Original software

The first copy of Vista, vista-2.0.tar.gz, is the package under Samples; whether its FTP address still answers was not checked. Vista's [home page](https://www.cs.ubc.ca/labs/lci/vista/vista.html) is still there, but a page for downloads that it leads to is gone.

- [vistaio](https://github.com/gerddie/vistaio/tree/f1d3f364e823c0cfaab0fad0796a51c6af0aa002): a later library by somebody else that reads and writes the files

The titles of archive.org were searched for "Vista" together with "computer vision", which have none.

## Related formats

- [VIPS](../v/vips.md): another format that uses `.v`

## Technical specification

From Vista's own page, for `.v`:

- The first part is plain text and describes the objects in the file. It can be changed with a text editor.
- The second part holds what has to be small, such as pixels, with the same byte order on every computer.
- Users can add their own properties and their own kinds of object.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Vista_data_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Vista_data_file), CC0
- <https://github.com/gerddie/vistaio>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 462
- <https://cs.ubc.ca/labs/lci/vista/file.html>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
