---
id: tiff
name: "TIFF"
also_known_as: ["Image Exchange Format", "Island Graphics TIFF"]
kinds: ["raster"]
extensions: ["tif", "tiff"]
mime_types: ["image/tiff", "image/ief"]
platforms: []
developers: ["Aldus", "Adobe"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "TIFF"
  pronom: ["fmt/353"]
  wikidata: ["Q215106"]
  loc: ["fdd000022"]
  dexvert: ["tiff"]
opened_by: "library"
status: researched
needs: []
---

# TIFF

TIFF, formerly known as Tag(ged) Image File Format, is an image format capable of storing multiple high quality images in a single file.

## How to recognise it

TIFF files begin with bytes `4D 4D 00 2A` (big-[endian](https://fileformats.archiveteam.org/wiki/Endianness)), or `49 49 2A 00` (little-endian). 

This does not account for [BigTIFF](../b/bigtiff.md) format, which you may or may not consider to be a kind of TIFF.

#### File signatures

Some TIFF-like formats use a different file signature (the first few bytes of the file) to help identify them. Some of the known signatures are listed here.

(For formats lacking a public specification, this table may include a hypothetical signature for a byte order that has not been observed.)

| Big-endian signature | Little-endian signature | Format |
|---|---|---|
| `4d 4d 00 2a` | `49 49 2a 00` | TIFF |
| `4d 4d 00 2b` | `49 49 2b 00` | [BigTIFF](../b/bigtiff.md) |
| `4d 4d 00 55` | `49 49 55 00` | [Panasonic RAW/RW2](../p/panasonic-raw-rw2.md) |
|  | `49 49 bc 01` | [JPEG XR](../j/jpeg-xr.md) |
|  | `49 49 4e 31` | [NIFF (Navy Image File Format)](../n/niff-navy-image-file-format.md) |
| `4d 4d 43 52` | `49 49 52 43` | [DNG camera profile](https://fileformats.archiveteam.org/wiki/DNG_camera_profile) |
| `4d 4d 4f 52` | `49 49 52 4f` | [Olympus ORF](../o/olympus-orf.md) |
| `4d 4d 53 52` | `49 49 52 53` | [Olympus ORF](../o/olympus-orf.md) |
|  | `45 50 2a 00` | [MDI](../m/mdi.md) |

Non-TIFF formats that could be mistaken for TIFF include:
- [3DS](https://fileformats.archiveteam.org/wiki/3DS)
- [Picture Publisher](../p/picture-publisher.md)

Names other tools give it: `Tagged Image File Format`, `TIFF image data`, `TIFF Datei`, `Macintosh TIFF bitmap (MacBinary)`, `image/tiff`, `piped tiff sequence (tiff_pipe)`, `eXtended Image File Format bitmap`, `CorelChart chart`, `QuickLink II Fax bitmap (new)`, `Hasselblad 3F RAW image`, `Wang Image File Format bitmap (TIFF with WANG tags)`.

## Versions and variants

| Revision | Date | What changed |
|---|---|---|
| 3.0 | September 1986 | first published version |
| 4.0 | April 1987 | small changes |
| 5.0 | 1988 | palettes and LZW packing |
| 6.0 | June 1992 | JPEG and a basic set that every program should read |
| 6.0 supplements | September 1995, March 2002 | see the technical notes below |

For revision 5.0, the copies linked below are dated 8 August 1988, while Wikipedia says October 1988. PRONOM has one entry, [fmt/353](https://pronom.nationalarchives.gov.uk/fmt/353).

### Image Exchange Format

Image Exchange Format is a set of rules for sending black-and-white pictures, mostly faxes, over the early internet. The files are ordinary [TIFF](../t/tiff.md) files with fewer choices. It was published as RFC 1314 in April 1992. It is not the Exif format of cameras.

How to recognise it: A [TIFF](../t/tiff.md) file; MIME type `image/ief`. There is no other mark.

Date: 1992 (sourced).

### Island Graphics TIFF

Island Graphics TIFF is a variant of the [TIFF](../t/tiff.md) graphic format used by software from Island Graphics, which has been developing graphics software for Unix-type platforms since the 1980s. ([Islandsoft](https://web.archive.org/web/19970414170349/http://www.islandsoft.com/products.html) is an office software company that was spun off from Island Graphics.)

How to recognise it: A [TIFF](../t/tiff.md) file with tags from 32953 to 32956.

Date: ~1988 (unsourced estimate).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| netpbm tifftopnm | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| iconvert | separate converter |
| ImageMagick (via dexvert) | separate converter |
| tkimgConvert | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| imjview (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Most multi-format image viewers and editors support TIFF to some extent. Applications listed here have been selected arbitrarily.
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [TIFF.js](https://github.com/GPHemsley/tiff-js)
- [IrfanView](http://www.irfanview.com/)
- [fixit_tiff (repairs TIFF files, example: broken datetime, wrong tag order and many more errors, also archeological tools included)](http://andreas-romeyke.de/software.html#_fixit_tiff)
- [checkit_tiff (validates baseline TIFFs against textual rules, incredible fast and very deep analysis)](http://andreas-romeyke.de/software.html#_checkit_tiff)
- [AsTiffTagViewer](https://archive.org/details/tucows_356166_AsTiffTagViewer) - shows TIFF tags, handy tool for analysis
- [tif2png](https://github.com/Xelitan/tif2png) - simple command line converter

## Documentation

- [TIFF, Revision 6.0 (archived)](https://web.archive.org/web/20240105065600/https://developer.adobe.com/content/dam/udp/en/open/standards/tiff/TIFF6.pdf) (1992-06-03)
- TIFF Revision 5.0 (1988-08-08): [HTML](http://cool.conservation-us.org/bytopic/imaging/std/tiff5.html), [Text](http://www.martinreddy.net/gfx/2d/TIFF-5.txt), [TIFF_50.DOC](https://web.archive.org/web/20040906203648/http://myfileformats.com/files/TIFF_50.ZIP)
- Tag Image File Format Rev 4.0 (1987-04-31): [HTML](http://cool.conservation-us.org/bytopic/imaging/std/tiff4.html), [Text](http://www.martinreddy.net/gfx/2d/TIFF-4.txt)
- [Adobe PageMaker 6.0 TIFF Technical Notes (archived)](https://web.archive.org/web/20150906224809/http://partners.adobe.com/public/developer/en/tiff/TIFFPM6.pdf) (1995-09-14)
- [Adobe Photoshop TIFF Technical Notes (archived)](https://web.archive.org/web/20150907180418/http://partners.adobe.com/public/developer/en/tiff/TIFFphotoshop.pdf) (2002-03-22) - Defines tag 37724, compression types 7 and 8, photometric interpretation types 8 and 9
- [Adobe Photoshop TIFF Technical Note 3](http://chriscox.org/TIFFTN3d1.pdf) (2005-04-08)
- [TIFF/A draft specification](http://www.digitalmeetsculture.net/wp-content/uploads/2015/04/EASY-INNOVA-4.-TIFF-A-Standard-Proposal.pdf) (2015-02)

#### Metadata tags

- [AWare Systems TIFF Tag Reference (archived)](https://web.archive.org/web/20240408220931/https://www.awaresystems.be/imaging/tiff/tifftags.html)
- <http://www.digitizationguidelines.gov/guidelines/TIFF_Metadata_Final.pdf>
- [Tags for TIFF](https://www.loc.gov/preservation/digital/formats/content/tiff_tags.shtml), Library of Congress

- Specification: <https://web.archive.org/web/20240105065600/https://developer.adobe.com/content/dam/udp/en/open/standards/tiff/TIFF6.pdf>

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Tagged_Image_File_Format)
- [TIFF File Format Summary](https://www.fileformat.info/format/tiff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Adobe Developer Resources for TIFF](http://partners.adobe.com/public/developer/tiff/index.html)
- [Adobe Photoshop File Formats Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) from October 2013
- [JHOVE2 TIFF Module Specification 2.0.0](https://web.archive.org/web/20151027214746/https://bytebucket.org/jhove2/main/wiki/documents/JHOVE2-TIFF-module-spec-2-0-0.pdf) (archived copy) (useful TIFF information)
- [TIFF chart](https://twitter.com/angealbertini/status/532274856151109632/photo/1)
- [TIFF Format Preservation Assessment (British Library)](http://wiki.dpconline.org/images/f/f3/TIFF_Assessment_v1.2_external.pdf)
- [TIFF Analysis 3rd Release](https://github.com/friesey/preservation-tools/releases/tag/v0.3_TiffAnalysis_alpha)
- [TI/A Standard Initiative](http://ti-a.org/)
- [Using EXIFTool to address “Tag out of sequence” errors in images (and a 101 level dive into tags)](http://openpreservation.org/blog/2017/04/09/using-exiftool-to-address-tag-out-of-sequence-errors-in-images-and-a-101-level-dive-into-tags/)
- [Graphic documenting format (LE)](https://github.com/corkami/pics/blob/669facbb0b6a977f959ae6473b8346e98cf23f53/binary/TIFF_LE.png)
- [Graphic documenting format (BE)](https://github.com/corkami/pics/blob/669facbb0b6a977f959ae6473b8346e98cf23f53/binary/TIFF_BE.png)
- [Mr TIFF](https://inventingthefuture.ghost.io/mr-tiff/)
- [RFC 1314](https://www.rfc-editor.org/rfc/rfc1314): the standard
- [Header file noting the Island Graphics tag values](http://cran.r-project.org/bin/windows/extsoft/3.2/include/tiff.h)
- [TIFF_40.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTIFF%2FTIFF_40.TXT): version 4.0, April 1987, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [TIFF_50.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTIFF%2FTIFF_50.TXT): version 5.0, August 1988, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [TIFF6.PS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTIFF%2FTIFF6.PS): version 6.0, as PostScript, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [NOTE_60.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FTIFF%2FNOTE_60.TXT): draft of Technical Note 2 on JPEG, March 1995, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20121114115347/http://www.fileformat.info/format/tiff/sample/index.htm> (archived copy)
- [TIFF Test Images](https://libtiff.gitlab.io/libtiff/images.html)
- <http://people.sc.fsu.edu/~jburkardt/data/tif/tif.html> (dead link, no archived copy found)
- <https://github.com/openplanets/format-corpus/tree/be8d9e968cf857859ef2da032baaaa37252bd977/tiff-examples>
- <https://code.google.com/p/imagetestsuite/wiki/TIFFTestSuite>
- [TIFF with old-style JPEG compression](https://github.com/openpreserve/format-corpus/tree/be8d9e968cf857859ef2da032baaaa37252bd977/tiff-examples/old-style-jpeg-compression)
- [dexvert samples: tiff](https://sembiance.com/fileFormatSamples/image/tiff/)
- [MARBLES.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FMARBLES.TIF), [G4.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FG4.TIF), [FLAG_T24.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FFLAG_T24.TIF), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

See also [Category:TIFF](https://fileformats.archiveteam.org/wiki/Category:TIFF).

- Tag 700 contains [XMP](https://fileformats.archiveteam.org/wiki/XMP) data.
- Tag 32932 contains [TIFF annotation data](https://fileformats.archiveteam.org/wiki/TIFF_annotation_data).
- Tag 33723 contains [IPTC-IIM](https://fileformats.archiveteam.org/wiki/IPTC-IIM) data.
- Tag 34152 is for [AFCP](https://fileformats.archiveteam.org/wiki/AFCP).
- Tag 34377 contains [Photoshop Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources).
- Tags 34665 (Exif IFD), 34853 (GPS IFD), and 40965 (Interoperability IFD) point to [Exif](https://fileformats.archiveteam.org/wiki/Exif) directories.
- Tag 34675 contains an [ICC profile](https://fileformats.archiveteam.org/wiki/ICC_profile).
- Tag 37680: See [OLE Property Set](https://fileformats.archiveteam.org/wiki/OLE_Property_Set).
- Tag 37724 (ImageSourceData) contains (after a 36-byte signature) a "series of tagged blocks", as described in the Photoshop [PSD](../p/psd.md) specification and the Adobe Photoshop TIFF Technical Notes document. In some TIFF files, this data has been observed to use little-endian byte order, with block signatures of "MIB8" instead of the usual "8BIM".
- Tag 50933 (ExtraCameraProfiles) points to [DNG camera profiles](https://fileformats.archiveteam.org/wiki/DNG_camera_profile).
- [Raw camera formats](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors) are often based on TIFF.
- [IslandDraw](../i/islanddraw.md): a drawing program by the same makers
- [BTIF bank image](../b/btif-bank-image.md): an extension for bank cheques
- [Olympus FluoView TIFF](../o/olympus-fluoview-tiff.md): microscope pictures
- [Nikon Elements TIFF](../n/nikon-elements-tiff.md): microscope pictures
- [Nikon EZ-C1 TIFF](../n/nikon-ez-c1-tiff.md): microscope pictures

## Technical specification

### The layout in short

From the [TIFF 6.0 specification](https://www.itu.int/itudoc/itu-t/com16/tiff-fx/docs/tiff6.pdf).

- **Header**, 8 bytes: the byte order (`II` low byte first, `MM` high byte first), the number 42, and the place of the first directory (4 bytes). All places are counted in bytes from the start of the file.
- **Directory:** the number of entries (2 bytes), the entries, 12 bytes each and sorted by tag, then the place of the next directory (4 bytes), or 0.
- **Entry:** tag (2 bytes), type (2), number of values (4), and the values themselves or their place (4). If all values together fit into 4 bytes, they stand there, from the first byte on. Common types: 1 a byte, 2 text, 3 two bytes, 4 four bytes, 5 a fraction of two 4-byte numbers.
- **Pixels** are in strips. Tag 273 has the places of the strips, 279 their lengths in bytes when packed, 278 the rows in each (the last can have fewer). Tiles use 322 to 325 instead. Other needed tags: 256 width, 257 height, 258 bits for each sample, 277 samples for each pixel, 259 and 262 (see below).
- Rows are filled up to whole bytes. The first pixel is in the highest bits, unless tag 266 is 2. Tag 284 tells whether the samples of a pixel are together (1) or each colour has strips of its own (2).
- A **palette** (tag 320) has numbers of 16 bits: first all reds, then all greens, then all blues.
- **PackBits** (32773): a count from 0 to 127 is followed by count + 1 plain bytes; -1 to -127 means that the next byte is repeated 1 - count times; -128 does nothing. Each row is packed on its own.
- **LZW** (5): codes run from the highest bit down. 256 clears the table, 257 ends the strip, 258 is the first free code. Codes start with 9 bits, and the width grows one code earlier than in [GIF](../g/gif.md): the reader goes to 10 bits as soon as entry 510 is stored, to 11 after 1022 and to 12 after 2046. The writer clears the table after entry 4094. Every strip starts afresh.
- **Tag 317** = 2: each sample is stored as the difference from the same sample of the pixel to its left; the first pixel of a row is stored as it is.

What the ArchiveTeam wiki says:

### Discussion

A TIFF image may be uncompressed or use a compression scheme internally.  Two of the most widely used compression schemes in TIFF files are lossless, including [LZW](https://fileformats.archiveteam.org/wiki/LZW) and, for bitonal images [CCITT Group 4](../c/ccitt-group-4.md), as used for facsimile transmission [fax].  [JPEG](../j/jpeg.md) baseline DCT-based lossy compression is also used.

Several subtypes and extensions of TIFF exist, including [TIFF/EP](../t/tiff-ep.md), [TIFF/IT](../t/tiff-it.md), [DNG](../d/dng.md), [GeoTIFF](../g/geotiff.md), [TIFF-FX](../t/tiff-fx.md), and [BigTIFF](../b/bigtiff.md).  Multi-image TIFFs may represent sequences of images (such as scanned pages of a document), image tiles, or different versions of the same image, for example Pyramid TIFFs that incorporate images at different resolutions (often tiled).  Some software that can read and display a TIFF file may only open the primary image.

TI/A (formerly TIFF/A) is a proposed archival standard based on TIFF (but no longer using its name due to objections by Adobe, which owns the rights to the name TIFF) which is in progress of development.

### Format details

#### Compression

Tag 259 indicates the image compression scheme, as a coded integer. Some of the known compression schemes are listed below. Some of these are not used in genuine TIFF files, but only in other TIFF-like formats.

| Code | Compression scheme |
|---|---|
| 1 | uncompressed |
| 2 | CCITTRLE. 1-dimensional [CCITT Group 3](../c/ccitt-group-3.md). Essentially the same as code 3, but with different settings. There are no end-of-line markers, and each row is aligned on a byte boundary. See this [description](http://www.fileformat.info/mirror/egff/ch09_05.htm#CH09-DMYID.1.2) from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats). |
| 3 | 1- or 2-dimensional [CCITT Group 3](../c/ccitt-group-3.md), depending on the value of T4Options bit 0. |
| 4 | [CCITT Group 4](../c/ccitt-group-4.md) |
| 5 | [LZW](https://fileformats.archiveteam.org/wiki/LZW) |
| 6 | "Old style" [JPEG](../j/jpeg.md) |
| 7 | "New style" [JPEG](../j/jpeg.md) |
| 8 | [DEFLATE](https://fileformats.archiveteam.org/wiki/DEFLATE) ([zlib](https://fileformats.archiveteam.org/wiki/zlib) format) |
| 9, 10 | [JBIG](../j/jbig.md) (refer to [TIFF-FX](../t/tiff-fx.md)) |
| 32766 | [NeXT 2-bit RLE](https://fileformats.archiveteam.org/wiki/NeXT_2-bit_RLE) |
| 32767 | (Used by [Sony ARW](../s/sony-arw.md).) |
| 32769 | Packed RAW / NIKON_PACK (Used by [Epson ERF](../e/epson-erf.md).) |
| 32770 | (Used by [Samsung SRW](../s/samsung-srw.md).) |
| 32771 | CCITTRLEW. Same as code 2, except that rows are aligned on a 2-byte boundary. |
| 32773 | [PackBits](https://fileformats.archiveteam.org/wiki/PackBits) |
| 32809 | [ThunderScan compression](https://fileformats.archiveteam.org/wiki/ThunderScan_compression) |
| 32867 | Kodak KDC (unconfirmed) |
| 32895, 32896, 32897, 32898 | IT8CTPAD, IT8LW, IT8MP, IT8BL (refer to [TIFF/IT](../t/tiff-it.md)) |
| 32908 | PIXARFILM. Pixar 10-bit LZW |
| 32909 | PIXARLOG. Pixar companded 11-bit ZIP |
| 32946 | [DEFLATE](https://fileformats.archiveteam.org/wiki/DEFLATE) (same as code 8) |
| 32947 | (Used by [Kodak](https://fileformats.archiveteam.org/wiki/Kodak) DCS.) |
| 33003, 33005 | (Used by [Aperio SVS](../a/aperio-svs.md).) |
| 34661 | [JBIG](../j/jbig.md) |
| 34676 | SGILOG. 32-bit SGI Log Luminance RLE |
| 34677 | SGILOG24. 24-bit SGI Log Luminance packed |
| 34692 | (Used by [LuraDocument Format](../l/luradocument-format.md).) |
| 34712 | [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) |
| 34713 | (Used by [Nikon](https://fileformats.archiveteam.org/wiki/Nikon) NEF.) |
| 34715 | [JBIG2](../j/jbig2.md) ([TIFF-FX](../t/tiff-fx.md) extension) |
| 34718, 34719, 34720 | (Used by [MDI](../m/mdi.md).) |
| 34887 | [LERC](../l/lerc.md) |
| 34892 | Lossy JPEG (refer to [DNG](../d/dng.md)) |
| 34925 | [LZMA2](https://fileformats.archiveteam.org/wiki/LZMA2) |

Unregistered/private/rogue compression codes:

| Code | Compression scheme |
|---|---|
| 99 | JPEG (Used by [Leaf MOS](../l/leaf-mos.md).) |
| 103 | [IMPACJ](../i/impacj.md) |
| 262 | Kodak 262 (unconfirmed) |
| 50000 | [Zstandard](https://fileformats.archiveteam.org/wiki/Zstandard) |
| 50001 | [WebP](../w/webp.md) |
| 50002 | [JPEG XL](../j/jpeg-xl.md) |
| 65000 | (Used by [Kodak](https://fileformats.archiveteam.org/wiki/Kodak) DCR.) |
| 65535 | (Used by [Pentax PEF](../p/pentax-pef.md).) |

#### Color types

Tag 262 indicates the color type ("photometric interpretation") of the image, as a coded integer. Some of the known color types are listed below.

| Code | Color type |
|---|---|
| 0 | Grayscale or bi-level, white is 0 |
| 1 | Grayscale or bi-level, black is 0 |
| 2 | RGB |
| 3 | Palette color |
| 5 | CMYK |
| 6 | YCbCr |
| 8 | CIE L*a*b* |
| 9 | ICC L*a*b* |
| 10 | ITU L*a*b* (refer to [TIFF-FX](../t/tiff-fx.md)) |
| 32803 | CFA (refer to [DNG](../d/dng.md)) |
| 32844 | CIE Log2(L) |
| 32845 | CIE Log2(L) (u',v') |
| 34892 | LinearRaw (refer to [DNG](../d/dng.md)) |

### Metaformat files

- [Synalysis grammar file](https://www.synalysis.net/Grammars/tiff.grammar) (for Hexinator / Synalize It!; [more details](https://fileformats.archiveteam.org/wiki/Synalysis_grammar_file))
- [Okteta structure file](http://andreas-romeyke.de/okteta_tiff_HEAD.tar.gz) (for Okteta; [more details](https://fileformats.archiveteam.org/wiki/Okteta_grammar_file))
- [Kaitai grammar file](http://andreas-romeyke.de/kaitai_struct_formats_HEAD.tar.gz) (for [Kaitai](https://fileformats.archiveteam.org/wiki/Kaitai_Struct); own implementation for TIFF)
- [010 Binary Template](https://www.sweetscape.com/010editor/repository/files/TIF.bt) [010 Editor Information](https://www.sweetscape.com/010editor/)

### Libraries

- [](https://libtiff.gitlab.io/libtiff/)
- [TinyTIFF](https://github.com/jkriege2/TinyTIFF) - simple C/C++ library to read some TIFF files
- [Library for Delphi/Lazarus/Free Pascal](https://github.com/Xelitan/TIFF-for-Delphi-Lazarus-Free-Pascal) - open source library

### Image Exchange Format

From RFC 1314: a TIFF file of class B, with one or more pages. It allows the sizes of fax machines, or 300, 400 or 600 dots per inch.

### Island Graphics TIFF

What the ArchiveTeam wiki says:

#### Tag values

The TIFF format uses tags identified by number. Tag numbers 32952 through 32956 are registered to Island Graphics for its own specialized use. These values are known:

- `TIFFTAG_REFPTS`			32953	Image reference points
- `TIFFTAG_REGIONTACKPOINT`		32954	Region-xform tack point
- `TIFFTAG_REGIONWARPCORNERS`	32955	Warp quadrilateral
- `TIFFTAG_REGIONAFFINE`		32956	Affine transformation mat

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIFF), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/tiff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tiff.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 438
- <https://en.wikipedia.org/wiki/TIFF>
- Date of Image Exchange Format: [RFC 1314](https://www.rfc-editor.org/rfc/rfc1314) (April 1992)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Image_Exchange_Format), CC0
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Island_Graphics_TIFF), CC0
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
