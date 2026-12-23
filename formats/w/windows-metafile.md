---
id: windows-metafile
name: "Windows Metafile"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["wmf", "wmz", "apm"]
mime_types: ["image/wmf"]
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Windows Metafile"
  pronom: ["x-fmt/119"]
  wikidata: ["Q1072083"]
  loc: []
  dexvert: ["wmf"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Windows Metafile

Windows Metafile (WMF) is a vector graphics format native to Microsoft Windows 3.x. It stores a list of commands which, when executed, generate an image.

The term Windows Metafile usually refers specifically to WMF format, though it can also be an umbrella term that includes the successor format, [Enhanced Metafile](https://fileformats.archiveteam.org/wiki/Enhanced_Metafile) (EMF).

The .wmz extension reportedly indicates a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP)-compressed WMF file, but the only .wmz files we've seen are actually [gzip](https://fileformats.archiveteam.org/wiki/gzip)-compressed.

Most WMF files begin with a 22-byte "Aldus Placeable Metafile" header, which supplies suggested placement and scaling information. Some (mainly older) WMF files lack this header.

## How to recognise it

WMF data (usually?) begins with the byte sequence `01 00 09 00` or `02 00 09 00`. This sequence may appear at the beginning of a WMF file, but it is usually at offset 22, and the file begins with the Aldus Placeable Metafile signature of `D7 CD C6 9A`.

Names other tools give it: `Aldus Placeable Metafile`, `image/wmf`, `deark: wmf (WMF`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Windows Metafile Image | not given | [x-fmt/119](https://pronom.nationalarchives.gov.uk/x-fmt/119) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| Pillow plugin (third party) | reads |
| ImageMagick | reads, with conditions |
| iio2png | decodes the picture |
| wmf2svg | separate converter |
| uniconvertor | separate converter |
| soffice | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | needs a closed or Windows-only part |
| photoDraw (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Inkscape](http://inkscape.org/)
- [Scribus](https://fileformats.archiveteam.org/wiki/Scribus)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [libUEMF](https://sourceforge.net/projects/libuemf/)
- [libwmf](http://wvware.sourceforge.net/libwmf.html)
- [UniConvertor](https://sk1project.net/modules.php?name=Products&product=uniconvertor)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [[MS-WMF]: Windows Metafile Format](https://msdn.microsoft.com/en-us/library/cc250370.aspx) - Current version
- [Windows Metafile Format (wmf) Specification](https://www.loc.gov/preservation/digital/formats/digformatspecs/WindowsMetafileFormat(wmf)Specification.pdf) - Unknown version, 2007
- [Microsoft Docs: Windows-Format Metafiles](http://msdn.microsoft.com/en-us/library/dd145202%28v=VS.85%29.aspx)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Windows_Metafile)
- [Microsoft Windows Metafile File Format Summary](https://www.fileformat.info/format/wmf/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats).
- [Microsoft support: Windows Metafile Functions & Aldus Placeable Metafiles](http://support.microsoft.com/kb/66949)
- [MSDN: WmfPlaceableFileHeader structure](http://msdn.microsoft.com/en-us/library/windows/desktop/ms534075%28v=vs.85%29.aspx)
- <http://wvware.sourceforge.net/caolan/ora-wmf.html>

## Samples

- <http://cd.textfiles.com/10000gp2/COLORWMF/>
- <http://cd.textfiles.com/cdreview/cdreview66/MULTIM/MEDI8OR/CLIPART/PICTURES/>
- [dexvert samples: wmf](https://sembiance.com/fileFormatSamples/image/wmf/)

## Original software

None recorded yet.

## Related formats

- [Enhanced Metafile](https://fileformats.archiveteam.org/wiki/Enhanced_Metafile)
- [Segmented Hypergraphics](https://fileformats.archiveteam.org/wiki/Segmented_Hypergraphics)

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick uses libwmf where built, and LibreOffice as an outside program otherwise

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Windows_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_Metafile), CC0
- [dexvert: `src/format/image/wmf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wmf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 474
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
