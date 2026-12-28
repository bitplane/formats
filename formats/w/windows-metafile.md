---
id: windows-metafile
name: "Windows Metafile"
also_known_as: ["WMF"]
kinds: ["raster", "vector"]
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
status: researched
needs: []
---

# Windows Metafile

Windows Metafile (WMF) is a vector graphics format native to Microsoft Windows 3.x. It stores a list of commands which, when executed, generate an image.

The term Windows Metafile usually refers specifically to WMF format, though it can also be an umbrella term that includes the successor format, [Enhanced Metafile](../e/enhanced-metafile.md) (EMF).

The .wmz extension reportedly indicates a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP)-compressed WMF file, but the only .wmz files we've seen are actually [gzip](https://fileformats.archiveteam.org/wiki/gzip)-compressed.

Most WMF files begin with a 22-byte "Aldus Placeable Metafile" header, which supplies suggested placement and scaling information. Some (mainly older) WMF files lack this header.

## How to recognise it

WMF data (usually?) begins with the byte sequence `01 00 09 00` or `02 00 09 00`. This sequence may appear at the beginning of a WMF file, but it is usually at offset 22, and the file begins with the Aldus Placeable Metafile signature of `D7 CD C6 9A`.

Names other tools give it: `Aldus Placeable Metafile`, `image/wmf`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 3.0 | 1990 | First version | [Wikipedia: Windows Metafile](https://en.wikipedia.org/wiki/Windows_Metafile) |
| Windows 3.1 | 1992 | Fully described for the first time, in the books of the development kit | as above |
| [MS-WMF] | September 2006 | New description by Microsoft; version 18 is from 23 April 2024 | [Microsoft](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-wmf/4813e7fd-52d0-4f42-965f-228c8b7488d2) |
| Any | not given | [x-fmt/119](https://pronom.nationalarchives.gov.uk/x-fmt/119) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| [pillow-wmf](https://pypi.org/project/pillow-wmf/) (Pillow plugin) | draws the picture on any system, as Windows does |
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

### From the ArchiveTeam wiki

- [Scribus](../s/scribus.md)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [libUEMF](https://sourceforge.net/projects/libuemf/)
- [libwmf](http://wvware.sourceforge.net/libwmf.html)
- [UniConvertor](https://sk1project.net/modules.php?name=Products&product=uniconvertor)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [[MS-WMF]: Windows Metafile Format](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-wmf/4813e7fd-52d0-4f42-965f-228c8b7488d2) - Current version
- [Windows Metafile Format (wmf) Specification](https://www.loc.gov/preservation/digital/formats/digformatspecs/WindowsMetafileFormat(wmf)Specification.pdf) - Unknown version, 2007
- [Microsoft Docs: Windows-Format Metafiles](http://msdn.microsoft.com/en-us/library/dd145202%28v=VS.85%29.aspx)
- [Microsoft support: Windows Metafile Functions & Aldus Placeable Metafiles](http://support.microsoft.com/kb/66949) (not checked)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Windows_Metafile)
- [Microsoft Windows Metafile File Format Summary](https://www.fileformat.info/format/wmf/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats).
- [MSDN: WmfPlaceableFileHeader structure](http://msdn.microsoft.com/en-us/library/windows/desktop/ms534075%28v=vs.85%29.aspx)
- <http://wvware.sourceforge.net/caolan/ora-wmf.html>

## Samples

- <http://cd.textfiles.com/10000gp2/COLORWMF/>
- <http://cd.textfiles.com/cdreview/cdreview66/MULTIM/MEDI8OR/CLIPART/PICTURES/>
- [dexvert samples: wmf](https://sembiance.com/fileFormatSamples/image/wmf/)

## Original software

- [Windows 3.0 SDK](https://archive.org/details/win30sdk): 1 June 1990, the kit for writing programs for Windows 3.0
- [Windows 3.0 SDK, disk images](https://archive.org/details/microsoft-windows-3.0-sdk-1990-3.5-720k): 1990
- [Windows 3.0a, Italian](https://archive.org/details/microsoft-windows-3.0a-italian-3.5-720k.-7z): disk images

Windows itself writes and draws the files, for any program that asks for it.

## Related formats

- [Enhanced Metafile](../e/enhanced-metafile.md)
- [Segmented Hypergraphics](../s/segmented-hypergraphics.md)

## Technical specification

From the source of deark and Wikipedia.

- Most files start with 22 bytes added by Aldus: `D7 CD C6 9A`, the frame of the picture and its scale. Without them, the size of the drawing is not known.
- A header of 18 bytes follows, starting with `01 00 09 00`.
- Then come records, one for each drawing command. Each has its size, its number and its values.
- Some records make a tool, such as a pen, a brush or a font. It goes into a table, and later records choose it by its number.
- Bitmaps are stored inside records too, so a WMF file can hold nothing but one picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Windows_Metafile>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_Metafile), CC0
- [dexvert: `src/format/image/wmf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/wmf.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 474
- [im: `config/delegates.xml.in`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/config/delegates.xml.in)
- [Microsoft: \[MS-WMF\]](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-wmf/4813e7fd-52d0-4f42-965f-228c8b7488d2)
- [Wikipedia: Windows Metafile](https://en.wikipedia.org/wiki/Windows_Metafile)
- [deark: `modules/wmf.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/wmf.c)
