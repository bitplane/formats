---
id: enhanced-metafile
name: "Enhanced Metafile"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["emf", "emz"]
mime_types: ["image/emf"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Enhanced Metafile"
  pronom: ["x-fmt/153", "fmt/344", "fmt/345"]
  wikidata: []
  loc: []
  dexvert: ["emf"]
opened_by: "library"
status: researched
needs: ["versions"]
---

# Enhanced Metafile

Enhanced Metafile (EMF) is the drawing format of 32-bit Windows. A file is a list of the drawing calls that made the picture. It replaced [Windows Metafile](../w/windows-metafile.md) (WMF). EMF+ is an extension for the newer GDI+ graphics system, stored inside comments in an EMF file. Files with the extension `.emz` are reportedly EMF packed with gzip.

## How to recognise it

EMF files begin with bytes `01 00 00 00` (representing record type EMR_HEADER), and have ASCII "` EMF`" (with the leading space) at file offset 40.

EMF+ files are EMF files with the following characteristics. Let n be the 32-bit integer at offset 4. At offset n is the 32-bit integer 0x00000046 (representing record type EMR_COMMENT). At offset n+12 is the ASCII string "`EMF+`".

Names other tools give it: `Windows Enhanced Metafile`, `Microsoft Windows Enhanced Metafile`, `image/emf`.

## Versions and variants

PRONOM lists versions 1.0 ([x-fmt/153](https://pronom.nationalarchives.gov.uk/x-fmt/153)), 2.0 ([fmt/344](https://pronom.nationalarchives.gov.uk/fmt/344)) and 3.0 ([fmt/345](https://pronom.nationalarchives.gov.uk/fmt/345)). EMF+ data can be added to any of them.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and draws it on Windows only |
| [pillow-wmf](https://pypi.org/project/pillow-wmf/) (Pillow plugin) | draws the picture on any system, as Windows does, including EMF+ |
| ImageMagick | its own reader is for Windows only; elsewhere it calls LibreOffice |
| abydos | decodes the picture |
| Inkscape, Scribus | listed by the ArchiveTeam wiki |
| [libUEMF](https://sourceforge.net/projects/libuemf/) | library for reading and writing the records |
| deark | takes out stored pictures only |
| vibe2svg (AI-written decoder in dexvert) | draws the picture |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [\[MS-EMF\]: Enhanced Metafile Format](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-emf/91c257d7-c39d-4a36-9b1f-63e3f73d30ca), Microsoft; always the latest edition
- [Enhanced Metafile Format Plus Extensions](http://msdn.microsoft.com/en-us/library/cc230724.aspx), Microsoft
- [Windows Metafile](https://en.wikipedia.org/wiki/Windows_Metafile) on Wikipedia

## Samples

- [dexvert samples: emf](https://sembiance.com/fileFormatSamples/image/emf/)

## Original software

None recorded yet.

## Related formats

- [Windows Metafile](../w/windows-metafile.md): the older 16-bit format; similar idea, different records
- [Compucon EMF embroidery](../c/compucon-emf-embroidery.md): a design file for embroidery with the same ending, not related

## Technical specification

Little-endian. A file is a list of records, each with a 4-byte type and a 4-byte size. The first is a header with the size of the picture. The others set up pens, brushes, fonts and positions, or draw something. The records are different from those of WMF, and the two are not compatible.

## Open questions and notes

Wikipedia dates the format to 1992, with Windows NT 3.1; the ArchiveTeam wiki says 1993.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Enhanced_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Enhanced_Metafile), CC0
- [dexvert: `src/format/image/emf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/emf.js)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 238
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 480
- [im: `coders/emf.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/emf.c)
- [Wikipedia: Windows Metafile](https://en.wikipedia.org/wiki/Windows_Metafile)
