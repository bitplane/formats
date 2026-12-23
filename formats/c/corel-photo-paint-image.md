---
id: corel-photo-paint-image
name: "Corel Photo-Paint image"
also_known_as: []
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
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Corel Photo-Paint image

Corel Photo-Paint image (CPT) is the native format of the Corel Photo-Paint program, though this program also supports some other, more widely-used formats. It is apparently a different program from [Ability Office PhotoPaint](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint), though they both seem to be intended as replacements for [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop), and support the [PSD](https://fileformats.archiveteam.org/wiki/PSD) format among others.

The CPT format is a multi-layer bitmap with additional information stored. There are several versions, with considerable differences. An online document referred to as "CPT file format specification" is not to be an official spec (it contains comment "Zajebiście tajemnicze pole :-P" which translates from Polish as "Awesomly mysterious field :-P"), but rather an attempt to describe the format (most likely by reverse-engineering), and is incomplete (with lots of "TODO" notes).

It usually (always?) contains a thumbnail. Both image and thumbnail are compressed.

## How to recognise it

Names other tools give it: `Corel Photo Paint bitmap`, `Corel Photo-Paint image`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Corel Photo-Paint Image | not given | [x-fmt/144](https://pronom.nationalarchives.gov.uk/x-fmt/144) |

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture: marked "Vibe coded by Claude"; opens CPT7FILE and CPT9FILE with the values 1, 5, 6, 10 and 14 at byte 8; notes claim an average 99.0% match on 74 files, so not exact |
| XnView | named in its format list, depth unknown |
| Chasys Draw IES (freeware, closed) | named in its format list, depth unknown: its author worked out CPT7, CPT8 and CPT9 from files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: draft 0.01 (2011), incomplete: file header, colour models and chunk names, nothing on the compression

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Corel_Photo-Paint)
- [Corel site](http://www.corel.com/)

## Samples

- [Gallery 3 Software and CPT samples in directory IMGLISTS](https://archive.org/details/cg1000000disk01)
- [dexvert samples: corelPhotoPaint](https://sembiance.com/fileFormatSamples/image/corelPhotoPaint/)
- more on the Corel Gallery 1,000,000 disc (folder IMGLISTS)

## Original software

- Photo-Paint 8 (1997); Windows 32-bit; full program
- Where: Photo-Paint 8 for Windows 95 (disc images) on archive.org
- Exports: TIFF, PNG and PSD among others; PSD keeps objects and masks; TIFF covers 48-bit RGB
- Best starting point available: a program that writes it
- Remark: Photo-Paint 5 and 10 are there too

## Related formats

- [Corel Gallery](https://fileformats.archiveteam.org/wiki/Corel_Gallery)
- version 6 files are TIFF underneath (XnView reads those only); Corel Gallery and CorelDRAW come from the same maker
- Compression: tiles, each plain, one colour, LZW or a variable-width code, with an optional difference filter (from the AI-written notes, not checked)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format description

- [Draft spec v0.01](http://blog.argasinski.eu/wp-content/uploads/2011/08/cpt-specification-0.01.pdf)

## Open questions and notes

- how the layout was found: about 2,060 sample files plus study of PhotoPnt.exe and CNSFlt80.dll, by its own account
- gaps found by reading: the value at byte 8, which the AI-written notes call a format version, is the colour model in the 2011 draft (1 RGB, 3 CMYK, 5 grey, 6 black and white, 10 indexed, 11 Lab, 12 48-bit RGB, 14 16-bit grey)
- so CMYK, Lab and 48-bit RGB are refused, and 16-bit grey is read as grey plus transparency
- files marked CPT8FILE are refused
- at most 16 blocks are read, while two of the three local samples hold 18 and 20
- Other work: none in PNGCrushCS's list of missing formats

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
- `sources/p3/cpt/cpt-spec-wb.pdf` (survey file; public link needed)
- [dexvert: `bin/vibe2png/corelPhotoPaint/corelPhotoPaint.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/corelPhotoPaint/corelPhotoPaint.py)
