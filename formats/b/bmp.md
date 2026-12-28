---
id: bmp
name: "BMP"
also_known_as: ["DIB", "Windows Bitmap", "Device-Independent Bitmap"]
kinds: ["raster"]
extensions: ["bmp", "rle", "dib", "854", "i61", "ggp"]
mime_types: ["image/bmp", "image/x-bmp", "image/x-ms-bmp"]
platforms: ["Windows", "OS/2"]
developers: ["Microsoft", "IBM"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "BMP"
  pronom: ["fmt/115", "fmt/116", "fmt/117", "fmt/118", "fmt/119", "x-fmt/270", "x-fmt/25"]
  wikidata: ["Q192869"]
  loc: ["fdd000189"]
  dexvert: ["bmp"]
opened_by: "library"
status: researched
needs: []
---

# BMP

BMP is a family of raster image file formats primarily used on Microsoft Windows and OS/2 operating systems. The format is sometimes known as Device-Independent Bitmap (DIB), since, when loaded into memory using Windows software, the image is held as a DIB structure.

Though seemingly a simple format, it is complicated by its many different versions, lack of an official specification, lack of any version control process, and ambiguities and contradictions in the documentation.

## How to recognise it

No MIME type has been officially registered. Strings found in practice are:  image/bmp; image/x-bmp; image/x-ms-bmp

The usual filename extension is .bmp. Extensions .rle (for RLE-compressed images) and .dib (which sometimes indicates that the file lacks a file header) are also sometimes seen. Many other extensions have been used by various applications.

BMP files start with the ASCII signature "`BM`".

The bytes at the beginning of the file match one of these two patterns:

 42 4d ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 00 00 0c 00 
 00 00 ?? ?? ?? ?? 01 00 ?? 00

or

 42 4d ?? ?? ?? ?? ?? ?? ?? ?? ?? ?? 00 00 ?? 00 
 00 00 ?? ?? ?? ?? ?? ?? ?? ?? 01 00 ?? 00

The "reserved" bytes at offset 6 to 9 are usually all zero, but a few OS/2 BMP files have nonzero "hotspot coordinates" there.

Compare to [VBM (VDC BitMap)](../v/vbm-vdc-bitmap.md) and [GXA](../g/gxa-bethesda-softworks.md), other formats with similar signatures.

Names other tools give it: `Windows Bitmap`, `Device independent bitmap graphic`, `Run Length Encoded bitmap`, `Mac BMP bitmap (MacBinary)`, `image/x-dib`, `piped bmp sequence (bmp_pipe)`, `PC bitmap`, `image/bmp`, `deark: bmp`, `deark: dib`, `image:BmpFormat`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 2.0, OS/2 1.x | 1987 or 1988 | Header of 12 bytes | [Wikipedia](https://en.wikipedia.org/wiki/BMP_file_format), [fmt/115](https://pronom.nationalarchives.gov.uk/fmt/115) |
| Windows 3.0 | 1990 | Header of 40 bytes, by far the most common; adds packing of runs | as above, [fmt/116](https://pronom.nationalarchives.gov.uk/fmt/116) |
| OS/2 2.0 | 1992 | Header of up to 64 bytes, with two packings of its own | as above, [x-fmt/270](https://pronom.nationalarchives.gov.uk/x-fmt/270) |
| Windows NT | 1993 | 16 and 32 bits per pixel, with masks for the colours | as above, [fmt/117](https://pronom.nationalarchives.gov.uk/fmt/117) |
| Windows 4 | 1995 | Header of 108 bytes; transparency and colour spaces | as above, [fmt/118](https://pronom.nationalarchives.gov.uk/fmt/118) |
| Windows 5 | not found here | Header of 124 bytes; ICC colour profiles; came with Windows 98, says the wiki | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMP), [fmt/119](https://pronom.nationalarchives.gov.uk/fmt/119) |

### Endings for a kind of screen

Microsoft's manual of 1992 for making Windows help files names BMP files after the screen that they are for: `MYBUTTON.EGA`, `MYBUTTON.VGA` and `MYBUTTON.854` (for IBM's 8514). A compiler joins them into one [`.mrb` file](../s/segmented-hypergraphics.md) ([Windows 3.1 Programming Tools](https://archive.org/details/bitsavers_microsoftwProgrammingTools1992_10444198), page 30).

### Logos for Nokia phones

The program gnokii takes the endings `.i61` and `.ggp` for plain BMP pictures: it knows them by the same `BM` and writes the same bytes for all three ([source](https://github.com/pkot/gnokii/blob/93c43615e201e482e6326e24418363fe693b44b6/common/gsm-filetypes.c)).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| netpbm bmptopnm | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| powerpaint | separate converter |
| GARbro | separate converter |
| tkimgConvert | separate converter |
| XnView | named in its format list, depth unknown |
| noesis (run by dexvert, win7) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| imageAlchemy (run by dexvert, dos) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

BMP is widely supported by graphics software, including web browsers. Software listed here has been arbitrarily selected.
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- Most of the format (but not the BITMAPFILEHEADER) is defined in the [Windows Metafile Specification](https://docs.microsoft.com/en-us/openspecs/windows_protocols/ms-wmf/4813e7fd-52d0-4f42-965f-228c8b7488d2) (as "DeviceIndependentBitmap")
- Defined in the [RIFF specification](https://www.aelius.com/njh/wavemetatools/doc/riffmci.pdf) (as Device Independent Bitmap File Format)
- [Bitmap Storage](https://learn.microsoft.com/en-us/windows/win32/gdi/bitmap-storage): Microsoft's overview of the file, with all bytes of a 32×32 picture of 16 colours as an example
- [BITMAPFILEHEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapfileheader)
- [BITMAPCOREHEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapcoreheader)
- [BITMAPINFOHEADER](https://docs.microsoft.com/en-us/previous-versions/dd183376(v=vs.85))
- [BITMAPINFOHEADER (Windows CE 5.0)](https://docs.microsoft.com/en-us/previous-versions/windows/embedded/aa452885(v=msdn.10))
- [BITMAPV4HEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapv4header)
- [BITMAPV5HEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapv5header)
- [Another site with format descriptions](http://www.digicamsoft.com/bmp/bmp.html)

### More links

- [BMP file format](https://en.wikipedia.org/wiki/BMP_file_format)
- [Microsoft Windows Bitmap File Format Summary](https://www.fileformat.info/format/bmp/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [OS/2 Bitmap File Format Summary](https://www.fileformat.info/format/os2bmp/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Bad Peggy: scans images for problems](http://coptr.digipres.org/Bad_Peggy) (the site did not answer; not checked)
- [BMP.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMICBMP%2FBMP.TXT): Microsoft's description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [BMPDIB.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMICBMP%2FBMPDIB.TXT): BMP with JPEG inside, Microsoft, 26 May 1993, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [READBMP.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FMICBMP%2FREADBMP.C): code in C that reads the files, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

#### Windows BMP v2
This format is fairly common, but examples of it can be hard to spot amidst all the BMPv3 files.
- <http://cd.textfiles.com/hobbesos29709/disk2/MULTIMED/BMP/> → BMPS*.ZIP, OS2ORBIT.ZIP, REALMERL.BMP
#### Windows BMP v3
- <http://cd.textfiles.com/mmplatinum/IMAGES/BMP/>
- <http://cd.textfiles.com/monstmedia/WIN/ICONS/>
- <http://cd.textfiles.com/maxx/tothemaxww/BMPMISC/>
#### OS/2 BMP 2.0
- [teamlog2.zip](http://kimludvigsen.dk/os2/os2/graphx/teamlog2.zip) → TEAMcol.bmp, teamcol2.bmp
- [CARDBMPS.ZIP](http://cd.textfiles.com/hobbesos29709/disk2/MULTIMED/BMP/CARDBMPS.ZIP) - Most of the files are OS/2 BMP 2.0
- [MAKMAN10.ZIP](http://cd.textfiles.com/hobbesos29709/disk1/GAMES/MAKMAN10.ZIP) - Some of the files are files OS/2 BMP 2.0
- [JUR_OS2.BMP](http://cd.textfiles.com/monstmedia/IMAGES/JUR_OS2.BMP)
- <http://cd.textfiles.com/pier/pier09/cdrom/036/> → os2bmp*.zip
#### Various
- [OS/2 BBS Files Archive](https://archive.org/details/OS2BBS) → 13-Bitmap.zip - Lots of OS/2 BMP 1.0 & 2.0 files
- [BMP Suite Image List](https://entropymine.com/jason/bmpsuite/bmpsuite/html/bmpsuite.html)
- [dexvert samples: bmp](https://sembiance.com/fileFormatSamples/image/bmp/)
- [MARBLES.BMP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMICBMP%2FMARBLES.BMP), [VENUS.BMP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMICBMP%2FVENUS.BMP), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [OS/2 Bitmap Array](../o/os-2-bitmap-array.md): several bitmaps in one file
- [Windows DDB](../w/windows-ddb.md): the bitmap of Windows 1.0
- [Pocket PC Bitmap](../p/pocket-pc-bitmap.md): Windows CE's version with 2 bits per pixel
- [Windows clipboard](../w/windows-clipboard.md): holds bitmaps without the file header

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

The term DIB can mean several different things:
- A synonym for BMP file format.
- An in-memory DIB object, with no file header. The header data and the bitmap data do not have to be stored contiguously. Some Win32 API functions use this format.
- A "packed DIB" memory object or file component, with no file header. The header data and the bitmap data are stored contiguously. This is a standard [clipboard format](../w/windows-clipboard.md), for example.
- A "packed DIB" stored in a file by itself. The `.pict` pictures in the `.rsr` archives of the game Imperialism 2 are an example: a 40-byte info header, 256 colours of 4 bytes and 8-bit rows, bottom row first ([Game Extractor's reader](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_RSR_RSRC_PICT.java); page "Imperialism 2 PICT" of the [XeNTaX wiki backup](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)). Both take the colours as red, green, blue, though a DIB normally has blue first. The `.dat` pictures of the game Touhou Mahjong are another example, with 8 bits and a palette or with 24 bits ([Noesis script](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/Textures/tex_touhouMahjong_dat.py)).

A number of Windows-centric formats contain some nonstandard modified or compressed form of BMP/DIB, intended to be reconstructed as a DIB at runtime.

### Format details

#### Compression

Images are usually uncompressed, but [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression can be used under some conditions. [JPEG](../j/jpeg.md), [PNG](../p/png.md), and [Huffman 1D](https://fileformats.archiveteam.org/wiki/Modified_Huffman) compression are also theoretically possible, but rarely supported.

#### File structure

A BMP file starts with a 14-byte "BITMAPFILEHEADER" structure.

Immediately after that is another header which we'll refer to as the "info header", though some versions of it are named "core header" instead. There are a number of different versions and sub-versions of it. It starts with 4-byte integer indicating its size, which mostly reveals its version.

The pixel data is pointed to by a field in BITMAPFILEHEADER. There can be other data segments, e.g. for a color palette, before (and, rarely, after) the pixel data.

Pixel data is usually stored from bottom up (but is top-down if the header indicates a negative height). If uncompressed, each row is padded to a multiple of 4 bytes.

### Well-known versions

#### Windows BMP v2

- Info header size: 12
- Info header name: BITMAPCOREHEADER
- PRONOM: [fmt/115](https://pronom.nationalarchives.gov.uk/fmt/115)

See also OS/2 BMP 1.0, below.

#### Windows BMP v3

- Info header size: 40
- Info header name: BITMAPINFOHEADER
- PRONOM: [fmt/116](https://pronom.nationalarchives.gov.uk/fmt/116), [fmt/117](https://pronom.nationalarchives.gov.uk/fmt/117)

This is by far the most widely used version of BMP. It was introduced with Windows 3.x. Windows NT extended it to support 16 and 32 bits/pixel.

Windows CE also extended it, for example to allow 2 bits/pixel (see [Pocket PC Bitmap](../p/pocket-pc-bitmap.md)), but its extensions were not migrated to the BMP v4 and v5 formats.

Microsoft's GDI+ reportedly supports BMP images with 64 bits/pixel<https://docs.microsoft.com/en-us/windows/win32/gdiplus/-gdiplus-types-of-bitmaps-about>, but no technical documentation of this extension has been located.

It is apparently possible for OS/2 BMP 2.0 format to masquerade as Windows BMP v3. The upshot is that if the compression type is 3 and the bit depth is 1, or the compression type is 4 and the bit depth is 24, then the file should be treated as OS/2 BMP 2.0.

#### Windows BMP v4

- Info header size: 108
- Info header name: BITMAPV4HEADER
- PRONOM: [fmt/118](https://pronom.nationalarchives.gov.uk/fmt/118)

Introduced with Windows 95. Adds support for transparency and colorimetry.

#### Windows BMP v5

- Info header size: 124
- Info header name: BITMAPV5HEADER
- PRONOM: [fmt/119](https://pronom.nationalarchives.gov.uk/fmt/119)

Introduced with Windows 98. Adds support for [ICC profiles](https://fileformats.archiveteam.org/wiki/ICC_profile).

### Other versions

#### Windows BMP v1

- PRONOM: [fmt/114](https://pronom.nationalarchives.gov.uk/fmt/114)

Also called DDB, this is the bitmap file format used by Windows 1.0. It's not really a BMP format. Refer to [Windows DDB](../w/windows-ddb.md).

#### OS/2 BMP 1.0

See also the [OS/2 BMP disambiguation page](https://fileformats.archiveteam.org/wiki/OS/2_BMP).
- Info header size: 12
- Info header name: BITMAPCOREHEADER or OS21XBITMAPHEADER
- PRONOM: [x-fmt/25](https://pronom.nationalarchives.gov.uk/x-fmt/25) (deprecated), [fmt/115](https://pronom.nationalarchives.gov.uk/fmt/115)

For practical purposes, OS/2 BMP 1.0 is identical to Windows BMP v2. But there can be at least one small difference: In OS/2 formats, the "Size" field at offset 2 (variously named "cbSize", "FileSize", or "bfSize") is sometimes set to the size of the headers, instead of the size of the file. For v1, that means it will be 26 (14+12). For v2, it can range from 30 to 78.

#### OS/2 BMP 2.0

- Info header size: 16–64 (16, 24, 40, 48, and 64 may be most common)
- Info header name: BITMAPCOREHEADER2 or OS22XBITMAPHEADER
- PRONOM: [x-fmt/270](https://pronom.nationalarchives.gov.uk/x-fmt/270)

OS/2 BMP 2.0 defines several file subtypes; here we are describing only the "Bitmap" subtype (files with a signature of "BM"). For other subtypes, see [OS/2 bitmap family](https://fileformats.archiveteam.org/wiki/OS/2_bitmap_family).

The header size can be reduced from its full size of 64 bytes. Omitted fields are assumed to have a value of zero.

The fields in the first 40 bytes of the header are (nearly) identical to those in Windows BMP v3, v4, and v5. The remaining fields are different.

OS/2 BMP 2.0 supports compression types "Huffman 1D" and "RLE24", unlike any other version of BMP.

#### BITMAPV2INFOHEADER

- Info header size: 52
- Info header name: BITMAPV2INFOHEADER

Uncertain; possibly an abbreviated V4/V5 header.

#### BITMAPV3INFOHEADER

- Info header size: 56
- Info header name: BITMAPV3INFOHEADER

Uncertain; possibly an abbreviated V4/V5 header.

#### Packed DIB file

Same as the common BMP formats, but omits the 14-byte file header.

#### OS/2 Bitmap Array

Sometimes, an [OS/2 Bitmap Array](../o/os-2-bitmap-array.md) file containing one or more bitmaps is considered to be a kind of BMP file. Such a file begins with an extra 14-byte header, with signature "`BA`". (But note that deleting this header is not quite enough to get a valid BMP file.)

### Symbol definitions

Here are the definitions, from the Windows SDKs, of some of the symbols used in the BMP documentation.

All integers use little-endian [byte order](https://fileformats.archiveteam.org/wiki/Endianness).

| Symbol | Definition |
|---|---|
| WORD | unsigned 16-bit integer |
| DWORD | unsigned 32-bit integer |
| LONG | signed 32-bit integer |
| BI_RGB | 0 |
| BI_RLE8 | 1 |
| BI_RLE4 | 2 |
| BI_BITFIELDS | 3 |
| (Huffman 1D) | 3 |
| BI_JPEG | 4 |
| (24-bit RLE) | 4 |
| BI_PNG | 5 |
| BI_ALPHABITFIELDS | 6 |
| BI_SRCPREROTATE | 0x8000 (?) |
| LCS_CALIBRATED_RGB | 0 |
| LCS_sRGB | `'sRGB'` = 0x73524742 |
| LCS_WINDOWS_COLOR_SPACE | `'Win '` = 0x57696e20 |
| PROFILE_LINKED | `'LINK'` = 0x4c494e4b |
| PROFILE_EMBEDDED | `'MBED'` = 0x4d424544 |
| LCS_GM_BUSINESS | 1 |
| LCS_GM_GRAPHICS | 2 |
| LCS_GM_IMAGES | 4 |
| LCS_GM_ABS_COLORIMETRIC | 8 |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: BMP file format](https://en.wikipedia.org/wiki/BMP_file_format) (Windows 2.x, 1987; sources differ on whether OS/2 1.1 of 1988 had it first)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMP), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/bmp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bmp.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 476
- [Wikipedia: BMP file format](https://en.wikipedia.org/wiki/BMP_file_format)
- [Windows Metafile Specification](https://docs.microsoft.com/en-us/openspecs/windows_protocols/ms-wmf/4813e7fd-52d0-4f42-965f-228c8b7488d2)
- [RIFF specification](https://www.aelius.com/njh/wavemetatools/doc/riffmci.pdf)
- [Bitmap Storage](https://learn.microsoft.com/en-us/windows/win32/gdi/bitmap-storage)
- [BITMAPFILEHEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapfileheader)
- [BITMAPCOREHEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapcoreheader)
- [BITMAPINFOHEADER](https://docs.microsoft.com/en-us/previous-versions/dd183376(v=vs.85))
- [BITMAPINFOHEADER (Windows CE 5.0)](https://docs.microsoft.com/en-us/previous-versions/windows/embedded/aa452885(v=msdn.10))
- [BITMAPV4HEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapv4header)
- [BITMAPV5HEADER](https://docs.microsoft.com/en-us/windows/win32/api/wingdi/ns-wingdi-bitmapv5header)
- [Another site with format descriptions](http://www.digicamsoft.com/bmp/bmp.html)
- [Microsoft Windows Bitmap File Format Summary](https://www.fileformat.info/format/bmp/egff.htm)
- [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [OS/2 Bitmap File Format Summary](https://www.fileformat.info/format/os2bmp/egff.htm)
- [Bad Peggy: scans images for problems](http://coptr.digipres.org/Bad_Peggy)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- [Windows 3.1 Programming Tools](https://archive.org/details/bitsavers_microsoftwProgrammingTools1992_10444198), 1992
- [gnokii: `gsm-filetypes.c`](https://github.com/pkot/gnokii/blob/93c43615e201e482e6326e24418363fe693b44b6/common/gsm-filetypes.c)
