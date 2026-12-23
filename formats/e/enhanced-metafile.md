---
id: enhanced-metafile
name: "Enhanced Metafile"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["emf", "emz"]
mime_types: ["image/emf"]
platforms: ["Windows"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Enhanced Metafile"
  pronom: ["x-fmt/153", "fmt/344", "fmt/345"]
  wikidata: []
  loc: []
  dexvert: ["emf"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Enhanced Metafile

Enhanced Metafile (EMF) is a vector graphics format native to 32-bit versions of Microsoft Windows. It is the successor to [Windows Metafile](../w/windows-metafile.md) (WMF).

There is an extension of the format, named Enhanced Metafile Format Plus Extensions (EMF+).

The .emz filename extension is reportedly used for [gzip](https://fileformats.archiveteam.org/wiki/gzip)-compressed EMF files.

## How to recognise it

EMF files begin with bytes `01 00 00 00` (representing record type EMR_HEADER), and have ASCII "` EMF`" (with the leading space) at file offset 40.

EMF+ files are EMF files with the following characteristics. Let n be the 32-bit integer at offset 4. At offset n is the 32-bit integer 0x00000046 (representing record type EMR_COMMENT). At offset n+12 is the ASCII string "`EMF+`".

Names other tools give it: `Windows Enhanced Metafile`, `Microsoft Windows Enhanced Metafile`, `image/emf`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Microsoft Windows Enhanced Metafile | 1.0 | [x-fmt/153](https://pronom.nationalarchives.gov.uk/x-fmt/153) |
| Microsoft Windows Enhanced Metafile | 2.0 | [fmt/344](https://pronom.nationalarchives.gov.uk/fmt/344) |
| Microsoft Windows Enhanced Metafile | 3.0 | [fmt/345](https://pronom.nationalarchives.gov.uk/fmt/345) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| Pillow plugin (third party) | reads |
| ImageMagick | reads, with conditions |
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| deark | stored pictures only |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Inkscape](http://inkscape.org/)
- [Scribus](../s/scribus.md)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [libUEMF](https://sourceforge.net/projects/libuemf/)
- [abydos](http://snisurset.net/code/abydos/)
- [vibe2svg:emf](https://github.com/Sembiance/dexvert/tree/master/bin/vibe2svg/emf)

## Documentation

- [Enhanced Metafile Format](http://msdn.microsoft.com/en-us/library/cc230514.aspx)
- [Enhanced Metafile Format Plus Extensions](http://msdn.microsoft.com/en-us/library/cc230724.aspx)

### More links

- [Windows Metafile](https://en.wikipedia.org/wiki/Windows_Metafile)

## Samples

- [dexvert samples: emf](https://sembiance.com/fileFormatSamples/image/emf/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Though EMF is very similar in concept to [WMF](../w/windows-metafile.md), the format itself is quite different, and completely incompatible. It has a different record structure, and different command opcodes.

## Open questions and notes

- ImageMagick's own reader is for Windows only
- elsewhere it calls LibreOffice

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Enhanced_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Enhanced_Metafile), CC0
- [dexvert: `src/format/image/emf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/emf.js)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 238
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 480
- [im: `coders/emf.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/emf.c)
