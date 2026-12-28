---
id: png
name: "PNG"
also_known_as: []
kinds: ["raster"]
extensions: ["png"]
mime_types: ["image/png"]
platforms: []
developers: []
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: "PNG"
  pronom: ["fmt/13", "fmt/12", "fmt/11"]
  wikidata: ["Q178051"]
  loc: ["fdd000153"]
  dexvert: ["png"]
opened_by: "library"
status: researched
needs: []
---

# PNG

Portable Network Graphics (PNG) was devised starting in a discussion on newsgroup comp.graphics in 1995, with the first version of its specification released in 1996. The motivation for its creation was to create a free and unencumbered image format in the wake of the patent issue with [GIF](../g/gif.md).

PNG has become a very popular graphic format, but widespread adoption on the Web was slow due to the fact that the first specification came out over a year after the Web had begun to be popular with the general public, meaning that there were many sites and browsers out there not using and supporting the new format; subsequently, browsers began to support it, but often had rendering problems which persisted even in fairly late versions years later; this caused webmasters to be slow to switch from GIF to PNG, though many eventually did so. Since the [LZW](https://fileformats.archiveteam.org/wiki/LZW) patent that affected GIF is expired now, the "free format" motivation for the switch no longer applies.

Unlike GIF, PNG officially supports only still graphics, not animation. However [APNG](../a/apng.md), an unofficial extension of the PNG image format that retains the .png file extention does support animation. Another related format, [MNG](../m/mng.md), officially does support animation.

## How to recognise it

A file begins with an 8-byte signature: `89 50 4E 47 0D 0A 1A 0A`.

A standard PNG file also has ASCII "`IHDR`" at offset 12. You can check for this to distinguish it from [CgBI](../c/cgbi.md).

Names other tools give it: `Portable Network Graphics`, `PNG image data`, `Mac PNG bitmap (MacBinary)`, `PNG Plus`, `PNG Bild`, `image/png`, `piped png sequence (png_pipe)`, `image/apng`, `Animated Portable Network Graphics (apng)`, `Animated Portable Network Graphics`, `deark: png (PNG)`, `deark: png (APNG)`, `Format: PNG`, `image:PngFormat`, `Fireworks PNG bitmap`, `Krita Paint Op Preset`.

## Versions and variants

| Version | Date | What changed | PRONOM |
|---|---|---|---|
| 1.0 | 1996-10-01 (also RFC 2083, January 1997) | first version | [fmt/11](https://pronom.nationalarchives.gov.uk/fmt/11) |
| 1.1 | 1998-12-31 | clearer gamma and colour rules | [fmt/12](https://pronom.nationalarchives.gov.uk/fmt/12) |
| 1.2 | 1999-08-11 | adds `iTXt`, for text in any language | [fmt/13](https://pronom.nationalarchives.gov.uk/fmt/13) |
| second edition | 2003-11-10 | 1.2 rewritten as a W3C and ISO standard | |
| third edition | 2025-06-24 | adds animation (APNG) and HDR colour (`cICP`) | |

From [Wikipedia](https://en.wikipedia.org/wiki/Portable_Network_Graphics) and the [third edition](https://www.w3.org/TR/png-3/).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| netpbm pngtopam | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Support for PNG is ubiquitous. Software listed here may have been selected arbitrarily.
- [libpng](http://www.libpng.org/pub/png/libpng.html) and [zlib](http://www.zlib.net/)
- [pngcheck: official PNG tester and debugger](http://www.libpng.org/pub/png/apps/pngcheck.html)
- [TweakPNG: low-level utility for examining and modifying PNG image files](http://entropymine.com/jason/tweakpng/)
- [LodePNG](http://lodev.org/lodepng/)
- [libspng](https://libspng.org/)
- [Bad Peggy: scans images for problems](http://coptr.digipres.org/Bad_Peggy)
- [PNGtools: low-level manipulation of PNG structure](https://www.madebymikal.com/pngtools-0-4/)
- [PNGThermal: indicates compression cost per pixel](https://encode.su/threads/1725-pngthermal-pseudo-thermal-view-of-PNG-compression-efficiency)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [W3C PNG specification](http://www.w3.org/TR/PNG/) (latest version)
  - Specific versions: [1996-10-01](http://www.w3.org/TR/REC-png-961001) · [2003-05-20](http://www.w3.org/TR/2003/PR-PNG-20030520/) · [2003-11-10](http://www.w3.org/TR/2003/REC-PNG-20031110/)
- RFC 2083: PNG Specification Version 1.0
- [ISO/IEC 15948:2004](http://www.iso.org/iso/iso_catalogue/catalogue_tc/catalogue_detail.htm?csnumber=29581) (not free to download)
- [PNG Version 3, update as of June 2025](https://www.w3.org/TR/png-3/)

### More links

- [PNG website](http://www.libpng.org/pub/png/png.html)
- [Portable Network Graphics (Wikipedia)](https://en.wikipedia.org/wiki/Portable_Network_Graphics)
- [PNG File Format Summary](https://www.fileformat.info/format/png/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Forensics Wiki article](https://forensics.wiki/portable_network_graphics_%28png%29/)
- [PNG format mini-poster](http://imgur.com/a/MtQZv#7)
- [How to repair a PNG that has suffered DOS->Unix character conversion](https://mattscodecave.com/posts/plaidctf-2015---corrupt-png.html)
- [Getting the Most Out of PNG (Jeff Atwood)](http://blog.codinghorror.com/getting-the-most-out-of-png/)
- [How PNG Works](https://medium.com/@duhroach/how-png-works-f1174e3cc7b7#.n3l0wota6)
- [Hello, PNG!](https://www.da.vidbuchanan.co.uk/blog/hello-png.html)
- [PNG10.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FPNG%2FPNG10.TXT): tenth draft, May 1995, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [PNG Images](http://www.libpng.org/pub/png/png-sitemap.html#images)
- [pngimg.com](http://pngimg.com/)
- [dexvert samples: png](https://sembiance.com/fileFormatSamples/image/png/)
- [BASN2C08.PNG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPNG%2FBASN2C08.PNG), [BASN3P08.PNG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FPNG%2FBASN3P08.PNG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [APNG](../a/apng.md)
- [MNG](../m/mng.md)
- [JNG](../j/jng.md)
- [CgBI](../c/cgbi.md)
- [Portable Bitmap Format](../p/portable-bitmap-format.md)
- [zlib](https://fileformats.archiveteam.org/wiki/zlib)-style [DEFLATE](https://fileformats.archiveteam.org/wiki/DEFLATE) compression: Used to compress image and other data.
- [CRC-32](https://fileformats.archiveteam.org/wiki/CRC-32): Used to calculate a checksum of each chunk.
- [ICC profile](https://fileformats.archiveteam.org/wiki/ICC_profile): The format used by iCCP chunks.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

A PNG file consists of an 8-byte signature, followed by a sequence of chunks. Each chunk has an 8-byte header containing a 4-byte chunk length, and a 4-byte [chunk type code](https://fileformats.archiveteam.org/wiki/FourCC). Each chunk also has a 4-byte trailer containing a checksum.

### Extensions

#### Extensions by chunk type

| Chunk type | References and remarks |
|---|---|
| `oFFs`, `pCAL`, `sCAL`, `gIFg`, `gIFx`, `gIFt`, `fRAc` | Refer to [Extensions to the PNG 1.2 Specification, v1.2.0](http://pmt.sourceforge.net/specs/pngext-1.2.0-pdg-h20.html). |
| `sTER` | Refer to [Extensions to the PNG 1.2 Specification, v1.3.0](ftp://ftp.simplesystems.org/pub/libpng/png/documents/pngext-1.3.0-pdg.html). |
| `dSIG` | Refer to [Extensions to the PNG 1.2 Specification, v1.4.0](ftp://ftp.simplesystems.org/pub/libpng/png/documents/pngext-1.4.0-pdg.html), and the [PNG dSIG website](http://png-dsig.sourceforge.net/). |
| `acTL`, `fcTL`, `fdAT` | Used in [APNG](../a/apng.md) files. |
| `vpAg`, `caNv`, `orNT` | Used by [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick). |
| `CgBI` | Refer to [CgBI](../c/cgbi.md). |
| `eXIf`, `exIf` | [Exif](https://fileformats.archiveteam.org/wiki/Exif) metadata. Refer to [PNG Proposed eXIf chunk](http://ftp-osl.osuosl.org/pub/libpng/documents/proposals/eXIf/png-proposed-eXIf-chunk-2017-06-15.html) [approved 2017-07]. |
| `iDOT` | Used by Apple products. Some info at <https://www.hackerfactor.com/blog/index.php?/archives/895-Connecting-the-iDOTs.html>. |
| `cpIp`, `cmOD` | Used in [PNG Plus](../p/png-plus.md). |
| `prVW`, `mkBF`, `mkBS`, `mkBT`, `mkTS` | Used in [Fireworks PNG](../f/fireworks-png.md). |

#### Other extensions

- [XMP](https://fileformats.archiveteam.org/wiki/XMP) metadata can be stored in an `iTXt` chunk with keyword "XML:com.adobe.xmp". Refer to the [XMP Specification](https://fileformats.archiveteam.org/wiki/XMP), Part 3.

### Metaformat files

- [Kaitai Struct Spec](http://formats.kaitai.io/png/index.html)

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PNG), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 358
- <https://www.w3.org/TR/png-3/>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
