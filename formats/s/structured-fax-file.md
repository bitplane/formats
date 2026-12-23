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
status: researched
needs: ["date"]
---

# Structured Fax File

Structured Fax File format (SFF) is a bi-level raster image format used by ISDN devices that support CAPI (Common ISDN Application Programming Interface). An SFF file contains one or more images in [CCITT Group 3](../c/ccitt-group-3.md) format.

## How to recognise it

SFF files begin with a signature: The ASCII string "`Sfff`".

Names other tools give it: `structured fax file`, `Structured Fax Format bitmap`.

## Versions and variants

The header has a version number, which is always 1.

## What opens it

| Program | What it does |
|---|---|
| sfftobmp | turns a whole fax into BMP, PBM, JPEG or TIFF files; no writing of SFF |
| XnView | reads on Windows, with a plugin |
| nconvertWine (run by dexvert, wine) | another old program |
| irfanView (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [SFF Tools](http://sfftools.sourceforge.net/)

## Documentation

- [Structured Fax File Format Description](http://delphi.pjh2.de/articles/graphic/sff_format.php)

### More links

- [Wikipedia article](https://web.archive.org/web/20080527181333/http://en.wikipedia.org/wiki/Structured_Fax_File) (archived copy)

## Samples

- [testfax.sff](http://sourceforge.net/p/sfftools/code-0/HEAD/tree/sffview/trunk/testfax.sff)
- [dexvert samples: structuredFax](https://sembiance.com/fileFormatSamples/image/structuredFax/)

## Original software

None recorded yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the packing inside

## Technical specification

Low byte first. The document header has 20 bytes: the signature, the version, the number of pages, and where the first page, the last page and the document end. Each page starts with a byte of 254 and gives its resolution, its width in pixels and its number of lines. The usual width is 1728.

A line starts with a byte. Values from 1 to 216 give the number of bytes in the line. Zero means that a 16-bit length follows. Values from 217 to 253 stand for 1 to 37 empty lines. The pixels are packed with modified Huffman codes, lowest bit first.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Structured_Fax_File), CC0
- <https://manpages.debian.org/jessie/sfftobmp/sfftobmp.1.en.html>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 430
- [dexvert: `src/format/image/structuredFax.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/structuredFax.js)
- <https://sources.debian.org/src/sfftobmp/3.1.3-5/doc/readme>
- <http://delphi.pjh2.de/articles/graphic/sff_format.php>
