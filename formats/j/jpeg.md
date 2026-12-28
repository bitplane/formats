---
id: jpeg
name: "JPEG"
also_known_as: ["JPEG 1", "JIF", "MPH (MonkeyPhoto)"]
kinds: ["raster"]
extensions: ["jpg", "jpeg", "jpe", "jif", "mph"]
mime_types: ["image/jpeg"]
platforms: []
developers: ["Joint Photographic Experts Group (ISO/IEC and CCITT, now ITU-T)"]
first_released: "1992"
date_basis: "sourced; T.81 was approved on 18 September 1992"
registry_ids:
  just_solve: "JPEG"
  pronom: ["fmt/41", "fmt/645", "fmt/1507", "x-fmt/390", "x-fmt/391", "x-fmt/398"]
  wikidata: ["Q27996264"]
  loc: ["fdd000017"]
  dexvert: ["jpg"]
opened_by: "library"
status: researched
needs: []
---

# JPEG

JPEG is the best known way of storing photographs. It usually throws away some detail to make the file small ([DCT compression](https://fileformats.archiveteam.org/wiki/DCT_compression)). It is named after the committee that wrote it, the Joint Photographic Experts Group. The same committee later made [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000), [JPEG-LS](../j/jpeg-ls.md), [JPEG XR](../j/jpeg-xr.md) and [JPEG XL](../j/jpeg-xl.md), which are different formats. Most `.jpg` files are [JFIF](../j/jfif.md) or [Exif](https://fileformats.archiveteam.org/wiki/Exif) files: JPEG data with a small extra header.

## How to recognise it

| Format | PRONOM | LoCFDD |
|---|---|---|
| JPEG | [fmt/41](https://pronom.nationalarchives.gov.uk/fmt/41) | [fdd000017](https://www.loc.gov/preservation/digital/formats/fdd/fdd000017.shtml) |
| Baseline JPEG |  | [fdd000149](https://www.loc.gov/preservation/digital/formats/fdd/fdd000149.shtml) |
| Progressive JPEG |  | [fdd000333](https://www.loc.gov/preservation/digital/formats/fdd/fdd000333.shtml) |
| [Lossless JPEG](../l/lossless-jpeg.md) |  | [fdd000334](https://www.loc.gov/preservation/digital/formats/fdd/fdd000334.shtml) |
| Other JPEG |  | [fdd000150](https://www.loc.gov/preservation/digital/formats/fdd/fdd000150.shtml) |
| JFIF 1.00 | [fmt/42](https://pronom.nationalarchives.gov.uk/fmt/42) |  |
| JFIF 1.01 | [fmt/43](https://pronom.nationalarchives.gov.uk/fmt/43) |  |
| [JFIF](../j/jfif.md) 1.02 | [fmt/44](https://pronom.nationalarchives.gov.uk/fmt/44) | [fdd000018](https://www.loc.gov/preservation/digital/formats/fdd/fdd000018.shtml) |
| Exif 2.0 JPEG | [x-fmt/398](https://pronom.nationalarchives.gov.uk/x-fmt/398) | [fdd000147](https://www.loc.gov/preservation/digital/formats/fdd/fdd000147.shtml) |
| Exif 2.1 JPEG | [x-fmt/390](https://pronom.nationalarchives.gov.uk/x-fmt/390) |  |
| [Exif](https://fileformats.archiveteam.org/wiki/Exif) 2.2 JPEG | [x-fmt/391](https://pronom.nationalarchives.gov.uk/x-fmt/391) |  |
| Exif 2.21 JPEG | [fmt/645](https://pronom.nationalarchives.gov.uk/fmt/645) |  |
| Exif 2.3.x JPEG | [fmt/1507](https://pronom.nationalarchives.gov.uk/fmt/1507) |  |
| [SPIFF](../s/spiff.md) | [fmt/112](https://pronom.nationalarchives.gov.uk/fmt/112) | [fdd000019](https://www.loc.gov/preservation/digital/formats/fdd/fdd000019.shtml) |

JPEG files begin with bytes `ff d8 ff`.

However, this does not distinguish them from [JPEG-LS](../j/jpeg-ls.md). To do that reliably, one may have to scan the file to look for one of the valid SOF segment types.

Names other tools give it: `JFIF JPEG bitmap`, `JPEG image data`, `JPEG bitmap`, `JPEG File Interchange Format`, `JFIF-EXIF JPEG Bitmap`, `Macintosh JPEG bitmap (MacBinary)`, `HSI JPEG bitmap`, `image/jpeg`, `piped jpeg sequence (jpeg_pipe)`, `Format: JPEG`, `JPEG Stereoscopic bitmap`, `JPEG based file :*:`, `Pegasus JPEG bitmap`, `OpalVision JPEG bitmap`, `JPEG 8BIM header (Mac) :mjpg:`.

## Versions and variants

The standard has several parts. ITU-T and ISO/IEC publish the same text under two numbers.

| Version | Date | What changed | Source |
|---|---|---|---|
| T.81 (ISO/IEC 10918-1) | September 1992; corrected January 2004 | The format itself | [ITU-T](https://www.itu.int/rec/T-REC-T.81/en) |
| T.83 (10918-2) | November 1994 | How to test programs | [ITU-T](https://www.itu.int/rec/T-REC-T.83/en) |
| T.84 (10918-3) | July 1996; amended April 1999 | Extensions, and the [SPIFF](../s/spiff.md) file format | [ITU-T](https://www.itu.int/rec/T-REC-T.84/en) |
| T.86 (10918-4) | June 1998; amended June 2012; new edition February 2024 | Registering profiles and application markers | [ITU-T](https://www.itu.int/rec/T-REC-T.86/en) |
| T.851 | September 2005 | Another arithmetic coder | [ITU-T](https://www.itu.int/rec/T-REC-T.851/en) |
| T.871 (10918-5) | May 2011 | [JFIF](../j/jfif.md) | [ITU-T](https://www.itu.int/rec/T-REC-T.871/en) |
| T.872 (10918-6) | June 2012 | Use in printing | [ITU-T](https://www.itu.int/rec/T-REC-T.872/en) |
| T.873 (10918-7) | May 2019; new editions June 2021 and September 2023 | Reference software | [ITU-T](https://www.itu.int/rec/T-REC-T.873/en) |

PRONOM lists a "Raw JPEG Stream" as [fmt/41](https://pronom.nationalarchives.gov.uk/fmt/41).

The kinds of JPEG a program may meet (baseline, progressive, lossless, arithmetic-coded, 12-bit, hierarchical) are described under Technical specification.

### MonkeyPhoto (`.mph`)

Photo frames and card designs that come with MonkeyPhoto, a program for photos and greeting cards. All the files that the ArchiveTeam wiki looked at were ordinary [JPEG](../j/jpeg.md) files with another extension.

How to recognise it: Begins with `FF D8 FF`, like any JPEG file. The extension is `.mph`.

Nothing but JPEG has been seen.

Date: ~2001 (unsourced estimate).

## What opens it

| Program | What it does |
|---|---|
| [libjpeg](http://www.ijg.org/) (Independent JPEG Group) | reads and writes. First released 7 October 1991; release 10 is from 25 January 2026 |
| [libjpeg-turbo](https://github.com/libjpeg-turbo/libjpeg-turbo) | reads and writes; faster, with the same programming interface |
| [mozjpeg](https://github.com/mozilla/mozjpeg) | reads and writes; built on libjpeg-turbo, tuned for smaller files |
| [Thomas Richter's libjpeg](https://github.com/thorfdbg/libjpeg) | reads and writes. Describes itself as a complete implementation of 10918-1, so also the rare kinds, and adds [JPEG XT](../j/jpeg-xt.md) |
| [Guetzli](https://github.com/google/guetzli) | writes only |
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| GDAL, ffmpeg, OIIO, netpbm, deark, wuimg | decode the picture |

Web browsers and nearly all picture programs open it too.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.81](http://www.w3.org/Graphics/JPEG/itu-t81.pdf) (originally CCITT Rec. T.81): The JPEG standard
- [ITU-T Rec. T.83](http://www.itu.int/rec/T-REC-T.83/en): Compliance testing
- [ITU-T Rec. T.84](http://www.itu.int/rec/T-REC-T.84/en): Extensions
- [ITU-T Rec. T.86](http://www.itu.int/rec/T-REC-T.86/en): Registration of JPEG Profiles, etc.
- [ITU-T Rec. T.851](http://www.itu.int/rec/T-REC-T.851-200509-I/en): (JPEG-1)-based still-image coding using an alternative arithmetic coder
- [ITU-T Rec. T.872](http://www.itu.int/rec/T-REC-T.872/en): Application to printing systems
- [ExifTool: The APP14 "Adobe" segment](https://exiftool.org/TagNames/JPEG.html#Adobe)
- ISO/IEC 10918: Digital compression and coding of continuous-tone still images
  - [ISO/IEC 10918-1:1994](http://www.iso.org/iso/catalogue_detail.htm?csnumber=18902) - Requirements and guidelines
    - [ISO/IEC 10918-1:1994/Cor 1:2005](http://www.iso.org/iso/catalogue_detail.htm?csnumber=41504) - Patent information update
  - [ISO/IEC 10918-2:1995](http://www.iso.org/iso/catalogue_detail.htm?csnumber=20689) - Compliance testing
  - [ISO/IEC 10918-3:1997](http://www.iso.org/iso/catalogue_detail.htm?csnumber=25037) - Extensions
    - ISO/IEC 10918-3:1997/Amd 1:1999 - Refer to [SPIFF](../s/spiff.md)
  - [ISO/IEC 10918-4:1999](http://www.iso.org/iso/catalogue_detail.htm?csnumber=25431) - Registration of JPEG profiles, ...
    - [ISO/IEC 10918-4:1999/Amd 1:2013](http://www.iso.org/iso/catalogue_detail.htm?csnumber=59454) - Application specific marker list
  - ISO/IEC 10918-5:2013 - Refer to [JFIF](../j/jfif.md)
  - [ISO/IEC 10918-6:2013](http://www.iso.org/iso/catalogue_detail.htm?csnumber=59634) - Application to printing systems
  - [ISO/IEC 10918-7:2019](https://www.iso.org/standard/75845.html) - Reference software
- [ISO/IEC 19566: JPEG Systems](https://jpeg.org/jpegsystems/index.html) (a collection of JPEG-related standards)
  - [ISO/IEC 19566-1](https://www.iso.org/standard/65348.html): Packaging of information using codestreams and file formats
  - [ISO/IEC 19566-2](https://www.iso.org/standard/67704.html): Transport mechanisms and packaging
  - [ISO/IEC 19566-4](https://www.iso.org/standard/73607.html): Privacy, security and IPR features
  - [ISO/IEC 19566-5](https://www.iso.org/standard/73604.html): JPEG Universal Metadata Box Format (JUMBF)
  - ISO/IEC 19566-6 - Refer to [JPEG 360](https://fileformats.archiveteam.org/wiki/JPEG_360)
  - [ISO/IEC 19566-7](https://www.iso.org/standard/78466.html): JPEG Linked Media Format
- [Final Call for Proposal for a JPEG Reference Software](https://jpeg.org/downloads/jpeg/wg1n76028-CfP-JPEG-reference-software.pdf) (2017-07)

### More links

- [JPEG (Wikipedia)](https://en.wikipedia.org/wiki/JPEG)
- [ExifTool JPEG Tags](https://exiftool.org/TagNames/JPEG.html)
- [List of JPEG Markers](https://www.disktuna.com/list-of-jpeg-markers/)
- [Malware Hidden Inside JPG EXIF Headers](http://blog.sucuri.net/2013/07/malware-hidden-inside-jpg-exif-headers.html)
- [What Is a JPEG? The Invisible Object You See Every Day](http://www.theatlantic.com/technology/archive/2013/09/what-is-a-jpeg-the-invisible-object-you-see-every-day/279954/)
- [Project L0SS](http://l0ss.elliepritts.com/), a collection of images demonstrating the glitches and artifacts caused by repeatedly recompressing JPEG images
- [Mozilla launches JPEG encoder mozjpeg to reduce webpage loads, results show up to 10% decrease in file size](http://thenextweb.com/insider/2014/03/05/mozilla-launches-jpeg-encoder-mozjpeg-improve-compression-rates-reduce-network-traffic-page-loads/)
- [Improving JPEG image encoding](http://andreasgal.com/2014/07/15/improving-jpeg-image-encoding/)
- [We don’t need new image formats: Mozilla works to build a better JPEG](http://arstechnica.com/information-technology/2014/07/we-dont-need-new-image-formats-mozilla-works-to-build-a-better-jpeg/)
- [Explanation of JPEG compression algorithm](http://www.ams.org/samplings/feature-column/fcarc-image-compression)
- [Lossless JPEG decompression](https://github.com/lclevy/libcraw2/blob/54caceb6aa3ec8aff1ae3102a498cb5438a75d74/docs/cr2_lossless.pdf)
- [Online demonstrator](http://xooyoozoo.github.io/yolo-octo-bugfixes/)- shows quality differences between similarly-sized images in JPEG, [JP2](../j/jp2.md), [WebP](../w/webp.md) and [BPG](../b/bpg.md) formats
- [Method to improve JPEG compression that was the subject of a now-expired patent](https://github.com/mozilla/mozjpeg/issues/182)
- [How JPG Works](https://medium.freecodecamp.com/how-jpg-works-a4dbd2316f35)
- [JPEG for the horseshoe crabs](http://frdx.free.fr/JPEG_for_the_horseshoe_crabs.pdf)
- [Why JPEG is like a photocopier](http://cloudinary.com/blog/why_jpeg_is_like_a_photocopier) - discussion of generation loss in JPEG and other lossy formats (with examples)
- [Using EXIFTool to address “Tag out of sequence” errors in images (and a 101 level dive into tags)](http://openpreservation.org/blog/2017/04/09/using-exiftool-to-address-tag-out-of-sequence-errors-in-images-and-a-101-level-dive-into-tags/)
- [JPEG Got the Blues](https://openpreservation.org/blog/2019/11/07/jpeg-got-the-blues/) - on properly rendering 32-bit (CMYK) JPEGs
- [Understanding and Decoding a JPEG Image using Python](https://yasoob.me/posts/understanding-and-writing-jpeg-decoder-in-python/)
- [MonkeyPhoto website](https://monkeymen.com/photo-greeting-cards.htm)

## Samples

- [dexvert samples: jpg](https://sembiance.com/fileFormatSamples/image/jpg/)
- `.mph`: many files come with the MonkeyPhoto trial, below
- [MARBLES.JPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FJFIF%2FMARBLES.JPG), [GLOBE.JPG](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FJFIF%2FGLOBE.JPG), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [MonkeyPhoto trial](https://monkeymen.com/InstallMonkeyPhoto.exe). 7-Zip can open some versions of the installer without running it.

## Related formats

- [JFIF](../j/jfif.md) is a subformat and extension, and uses APP0 "JFIF" and APP0 "JFXX" segments.
- [SPIFF](../s/spiff.md) is a subformat and extension, and uses an APP8 "SPIFF" segment.
- [JPEG-HDR](../j/jpeg-hdr.md) is an extension, and uses APP11 segments.
- [JPEG XT](../j/jpeg-xt.md) is an extension.
- [JPEG 360](https://fileformats.archiveteam.org/wiki/JPEG_360) is an extension, and/or a metadata format.
- [JPS](../j/jps.md) is an extension, and uses an APP3 "_JPSJPS_" segment.
- [Multi-Picture Format](../m/multi-picture-format.md) is an extension, and uses an APP2 "MPF" segment.
- The [Exif](https://fileformats.archiveteam.org/wiki/Exif) standard uses an APP1 "Exif" segment.
- [FlashPix](../f/flashpix.md) data is contained in APP2 "FPXR" segments in Exif-compliant JPEGs. Refer to the [Exif](https://fileformats.archiveteam.org/wiki/Exif) specification.
- [Photoshop Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources) is contained in an APP13 "Photoshop 3.0" segment.
- [IPTC-IIM](https://fileformats.archiveteam.org/wiki/IPTC-IIM) metadata often appears in JPEG files, embedded in [Photoshop Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources).
- [XMP](https://fileformats.archiveteam.org/wiki/XMP) metadata is contained in an APP1 "<http://ns.adobe.com/xap/1.0/"> segment.
- [ICC profile](https://fileformats.archiveteam.org/wiki/ICC_profile) data is contained in an APP2 "ICC_PROFILE" segment.
- Many other file formats, such as [TIFF](../t/tiff.md), [MNG](../m/mng.md)/[JNG](../j/jng.md), and [PDF](https://fileformats.archiveteam.org/wiki/PDF), can contain JPEG-compressed data or encapsulated JPEG files.
- (And we heard you like JPEG...) JPEG files themselves often contain thumbnail images in the form of embedded JPEG files, via formats such as [Exif](https://fileformats.archiveteam.org/wiki/Exif), [Photoshop Image Resources](https://fileformats.archiveteam.org/wiki/Photoshop_Image_Resources), or [JFIF](../j/jfif.md).

Formats that are not compatible with JPEG include [JPEG-LS](../j/jpeg-ls.md), [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000), [JPEG XR](../j/jpeg-xr.md), and presumably [JPEG XL](../j/jpeg-xl.md).

- [JPEG DNA](../j/jpeg-dna.md): a standard by the same group for pictures in DNA
- [Motion JPEG](../m/mjpeg-video.md): films in which each picture is a JPEG picture

## Technical specification

### Terminology

(In which we discuss the tired old question of whether JPEG is a file format, or a compression standard)

In the original specification (ITU-T Rec. T.81), the term JPEG refers only to an organization. The serialized form of the compression format it defines is referred to only as the "interchange format".

The followup ITU-T Rec. T.84 document says that JPEG can also refer to a set of standards, including at least Rec. T.81, Rec. T.83, and Rec. T.84. It also informally uses JPEG to refer to the Rec. T.81 interchange format.

ITU-T Rec. T.851 refers to the interchange format as JPEG-1.

The interchange format is almost a full-fledged portable file format, lacking only standard conventions and/or standard metadata elements to tell how to interpret it as an image. The missing pieces can be added in various ways. Some file formats, including [JFIF](../j/jfif.md), do so in such a way that the interchange format is used directly as a file format. In practice, the term JPEG often refers to the family of such file formats, and this usage does not seem unreasonable, especially since there is no other suitable name. The term JIF (for JPEG Interchange Format) has been tossed around, but it is an ambiguous term that doesn't necessarily refer to a file format, and it's unusable in practice due to similarity to [GIF](../g/gif.md).

It could be that JPEG is sometimes misused to mean [JFIF](../j/jfif.md), but such an accusation might be relying on the incorrect assumption that .jpg files always use JFIF format.

### Portability

In and of itself, JPEG is not really a suitable format for image interchange, for several reasons:
- It essentially only defines a way to store one or more arrays of numbers. It does not say how to interpret those numbers as an image. The decoder will just have to guess.
- It is large and general, and it might be unrealistic to expect every decoder to support all of it.
- It defines no standard metadata elements.

To address these issues, a number of JPEG subformats have been invented. [JFIF](../j/jfif.md) is by far the most popular of them, though a significant minority of JPEG files use [Exif](https://fileformats.archiveteam.org/wiki/Exif) instead. The [SPIFF](../s/spiff.md) file format was intended as a replacement for JFIF, but never caught on.

In practice, a portable JPEG file is pretty much "whatever the libjpeg software supports". This includes some varieties (such as RGB color) that do not conform to JFIF, and excludes some (such as lossless JPEG) that do.

### Format

A JPEG file consists largely of a sequence of tagged segments. Each segment begins with a two-byte "marker". (The term "marker" is often used to refer to the entire segment.) The first byte of a marker is 0xff. The second may have any value except 0x00 or 0xff, and indicates the type of data stored in the segment. Segment types are assigned names; for example, 0xd8 is "SOI", and 0xe1 is "APP1".

Segment types 0x01, and 0xd0 through 0xd9, consist entirely of the two-byte marker. All other markers are followed by a two-byte integer, high byte first, with the size of the segment, then the data. The size counts its own two bytes but not the marker, so size - 2 bytes of data follow. Any number of extra 0xff bytes may stand before a marker.

The image data is the exception to this segmented format. It appears following an "SOS" (0xda) segment, but there is no prefix to indicate its size. Instead, any 0xff bytes in the image data are escaped as 0xff 0x00, so that they won't be mistaken for markers. (Note that some JPEG-like formats, such as [JPEG-LS](../j/jpeg-ls.md) and [JPEG 2000 codestream](../j/jpeg-2000-codestream.md), use different rules for escaping 0xff bytes.)

#### From the data to the pixels

A short account of baseline JPEG; the details are in [T.81](https://www.w3.org/Graphics/JPEG/itu-t81.pdf), sections A, B, C, F and K.

- Huffman codes are read from the highest bit of each byte down. The restart markers 0xd0 to 0xd7 can stand between pieces of the data; the prediction of the DC values starts again from 0 after each.
- The picture is cut into blocks of 8x8. A block has one DC value, stored as the difference from the DC value of the block before of the same component, and 63 AC values in zigzag order, with runs of zeros packed.
- Each value is multiplied by its number in the quantization table, which is stored in zigzag order as well. The inverse DCT gives the samples, 128 is added, and the results are limited to 0 to 255.
- Components with fewer samples than others are enlarged. Then the colours are changed to RGB.
- CMYK files from Adobe programs hold inverted values (0 is full ink). [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/JpegImagePlugin.py) treats all CMYK files so.

#### Application segments

There are 16 segment types reserved for application-specific data: 0xe0 ("APP0") through 0xef ("APP15").

An APP segment's data often begins with NUL-terminated text string to identify the type of data contained in it. The actual payload data then begins after the NUL byte. This convention was standardized by ISO/IEC 10918-4:1999 (see ITU-T Rec. T.86), but is not as universal as one might hope. Most APP segments do have a signature of some sort, but because there is no simple matching algorithm that always works, identifying the signature can be difficult.

### Types of JPEG files

The following types are not disjoint. For example, a progressive JPEG may use arithmetic coding.

Some JPEG images do not belong to any of these types. An SOF1 segment is used if no other SOF segment applies.

#### Baseline

JPEGs with an SOF0 segment are known as Baseline JPEGs. They are always lossy, not progressive, use Huffman coding, and have a bit depth of 8. Every application that supports JPEG is supposed to at least support Baseline JPEG.

#### Progressive

Progressive JPEG rearranges the image data, so that the the first part of it represents a very low quality version of the entire image, rather than a high quality version of a small part of the image.

A progressive JPEG is identified by the presence of an SOF2, SOF6, SOF10, or SOF14 segment.

#### Non-interleaved

Color JPEG images may be either interleaved or non-interleaved.

In an interleaved JPEG, all the color components (e.g. Y, Cb, Cr) for a pixel are stored close together in the file.

In a non-interleaved JPEG, the image is separated into its color components, and each component is stored separately in the file.

Interleaving is not a simple yes/no option, because a single image may use both interleaved and non-interleaved scans (SOS segments) – in fact, progressive JPEGs usually do just that. Some JPEG decoders do not support non-interleaved images unless they use progressive encoding.

#### Arithmetic coding

Even lossy JPEG makes use of a lossless compression algorithm. The lossless algorithm is usually [Huffman coding](https://fileformats.archiveteam.org/wiki/Huffman_coding), but [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding) may be used instead. JPEG's arithmetic coding usually results in a smaller file size, but it is not as widely supported as one might hope, probably because it used to be encumbered by [patents](https://fileformats.archiveteam.org/wiki/patents).

An arithmetic-coded JPEG is identified by the presence of an SOF9, SOF10, SOF11, SOF13, SOF14, or SOF15 segment.

#### 12-bit

Except for Baseline JPEG, all lossy types of JPEG may use a bit depth of either 8 or 12 bits per sample. However, few applications support anything other than 8 bits.

Starting with version 9a, IJG libjpeg also supports bit depths of 9, 10, and 11. These depths are nonstandard, and libjpeg's implementation is nearly unusable in practice, because it only supports a single bit depth, which must be selected at compile time.

#### Lossless JPEG

Main article: [Lossless JPEG (original)](../l/lossless-jpeg.md)

JPEG supports true lossless compression, but it is used so rarely that JPEG is commonly thought of as strictly a lossy format.

A lossless JPEG is identified by the presence of an SOF3, SOF7, SOF11, or SOF15 segment.

See also the [Lossless JPEG disambiguation page](https://fileformats.archiveteam.org/wiki/Lossless_JPEG), for other uses of the term.

#### Hierarchical

Also called "differential", hierarchical JPEG is vaguely similar to progressive JPEG, but geared toward storing multiple sizes of the same image, such that the decoder can select the size it prefers. Hierarchical JPEGs are, to a close approximation, nonexistent.

A hierarchical JPEG is identified by the presence of an SOF5, SOF6, SOF7, SOF13, SOF14, or SOF15 segment.

### Color format

There are five JPEG color types that are reasonably portable:
- Grayscale
- YCbCr
- RGB
- YCCK
- CMYK

To make the compression more effective, RGB images are almost always transformed to YCbCr format when they are written to a JPEG file. However, many applications will still report that such images use "RGB" color. This may be because their authors weren't aware of the transformation, or because they considered it to be an internal part of the compression algorithm as opposed to a different colorspace. Unfortunately, this inconsistent terminology can make it hard to distinguish YCbCr JPEGs from the rare JPEGs that really do use RGB color.

YCCK is a transformed version of CMYK, and the same terminology confusion exists as with YCbCr and RGB.

The JPEG format does not have any clear way to indicate the color type of an image. Decoders usually determine the color type based on several factors:
- The number of color components
- The presence of a JFIF application segment
- The "color transform" field of the APP14 "Adobe" segment, if present
- The component ID numbers ({82, 71, 66} suggests RGB)

### SmartScale

Starting with version 7 or 8, the IJG libjpeg software has been adding nonstandard  "SmartScale" scaling and color transform features of debatable merit (source: [A Study on the Usefulness of DCT Scaling and SmartScale](http://www.libjpeg-turbo.org/About/SmartScale)) (source: [IJG swings again, and misses](http://hardwarebug.org/2010/02/01/ijg-swings-again-and-misses/)).

Notably, it is possible to achieve lossless DCT compression by setting the DCT block size to 1, and using RGB color if necessary.

Version 9 introduced a "reversible color transform" feature that can improve the compression of RGB images. Files with this feature contain a JPG8 (0xf8) segment.

### Notes

When saving a JPEG image from [Twitter](https://fileformats.archiveteam.org/wiki/Twitter) in Google Chrome / Chromium, it will save with the default extension .jpg-large. This is due to a [known bug](https://code.google.com/p/chromium/issues/detail?id=172529) (and one which shows no signs of being solved any time soon) in the way the browser sanitises Twitter image URLs (the filename is determined to be e.g. Xyzxyzxyz.jpg:large, which is sanitised to Xyzxyzxyz.jpg-large).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JPEG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/jpg.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpg.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 223
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MPH_(MonkeyPhoto)), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 284
- <https://monkeymen.com/photo-greeting-cards.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
