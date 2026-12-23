---
id: structured-fax-file
name: "Structured Fax File"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["sff"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Structured Fax File"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["structuredFax"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Structured Fax File

Structured Fax File format (SFF) is a bi-level raster image format used by ISDN devices that support CAPI (Common ISDN Application Programming Interface). An SFF file contains one or more images in [CCITT Group 3](../c/ccitt-group-3.md) format.

## How to recognise it

SFF files begin with a signature: The ASCII string "`Sfff`".

Names other tools give it: `structured fax file`, `Structured Fax Format bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| sfftobmp (open source) | decodes the picture: writes BMP, PBM, JPEG and TIFF |
| XnView | needs a closed or Windows-only part |
| nconvertWine (run by dexvert, wine) | another old program |
| irfanView (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [SFF Tools](http://sfftools.sourceforge.net/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [IrfanView](http://www.irfanview.com/) (with SFF PlugIn)

## Documentation

- [Structured Fax File Format Description](http://delphi.pjh2.de/articles/graphic/sff_format.php)

- Notes: defined by the CAPI interface standard

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Structured_fax_file)

## Samples

- [testfax.sff](http://sourceforge.net/p/sfftools/code-0/HEAD/tree/sffview/trunk/testfax.sff)
- [dexvert samples: structuredFax](https://sembiance.com/fileFormatSamples/image/structuredFax/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Structured_Fax_File), CC0
- <https://manpages.debian.org/jessie/sfftobmp/sfftobmp.1.en.html>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 430
- [dexvert: `src/format/image/structuredFax.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/structuredFax.js)
- <https://sources.debian.org/src/sfftobmp/3.1.3-5/doc/readme>
