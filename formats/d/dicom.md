---
id: dicom
name: "DICOM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dcm", "dic"]
mime_types: ["application/dicom", "image/dicom-rle"]
platforms: []
developers: ["American College of Radiology", "NEMA"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "DICOM"
  pronom: ["fmt/574"]
  wikidata: []
  loc: []
  dexvert: ["dicom"]
opened_by: "library"
status: researched
needs: ["specification"]
---

# DICOM

DICOM (Digital Imaging and Communications in Medicine) is the standard file format and network protocol for medical images such as X-ray, CT, MRI and ultrasound. It is kept by the American College of Radiology and NEMA, whose earlier versions were called ACR/NEMA. A file holds the picture together with data about the patient and the scan.

## How to recognise it

The most common filename extension is .dcm. Not all DICOM files have a filename extension.

DICOM files with a header have the ASCII signature "`DICM`" at byte offset 128.

Files without a header cannot be readily identified, though many begin with bytes `08 00 ?? 00`.

Names other tools give it: `DICOM medical imaging bitmap`, `Digital Imaging and Communications in Medicine File Format`, `DICOM medical imaging data`, `application/dicom`, `DICOM :dicom:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ACR/NEMA 300 | 1985 | first standard | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |
| ACR/NEMA 2.0 | 1988 | second version | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |
| DICOM ("3.0") | 1993 | new name, network support; still the current version, with regular additions | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |

Files can also differ in byte order, in whether data types are stored, and in how the pixels are packed; see below. PRONOM: [fmt/574](https://pronom.nationalarchives.gov.uk/fmt/574).

## What opens it

| Program | What it does |
|---|---|
| Pydicom (Python), Grassroots DICOM (C++) | specialist libraries, listed by the ArchiveTeam wiki |
| ImageMagick | reads: plain, RLE, JPEG and JPEG 2000 pixels; the last two need those libraries |
| Bio-Formats | decodes the picture |
| OpenImageIO | decodes the picture |
| abydosconvert | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The DICOM Standard, current edition](https://www.dicomstandard.org/current), free in PDF, HTML and other forms
- [Part 10, section 7.1](https://dicom.nema.org/medical/dicom/current/output/chtml/part10/chapter_7.html): the file header
- [Understanding DICOM with Orthanc](https://orthanc.chu.ulg.ac.be/book/dicom-guide.html)
- [DICOM File Format Basics](https://www.vladsiv.com/dicom-file-format-basics/)
- [A little bit of discussion](http://www.textfiles.com/programming/FORMATS/acr-nema.txt) of ACR/NEMA

## Samples

- [Examples of DICOM images](http://www.aycan.de/lp/sample-dicom-images.html)
- [dexvert samples: dicom](https://sembiance.com/fileFormatSamples/image/dicom/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format

While there are many complications involved in decoding a DICOM file, fundamentally it is simply a sequence of data blocks called attributes or elements. Each attribute contains a 16-bit group number and a 16-bit element number, conventionally written in hexadecimal and separated with a comma, e.g. "(0028,0011)".

#### Standard attributes

If an attribute's group number is even, then it is a standard attribute defined in the DICOM specification, and the group and element number together uniquely identify the meaning of the attribute.

#### Private attributes

If the group number is odd, then it is a private attribute, and it will have been preceded by a special attribute supplying a "private creator" identification string. A private attribute is uniquely identified by the combination of its creator identifier, group number, and the low byte of its element number.

Some examples of creator identifiers are `GEMS_IMAG_01` and `Philips Imaging DD 001`. An identifier is usually specific to a manufacturer of medical equipment, not to a particular medical device. Unfortunately, instead of having one specification per manufacturer, private attributes are usually only documented in device-specific "DICOM Conformance Statements", which list only the attributes used by that one device.

Examples of DICOM Conformance Statements (search the documents for "private creator"):
- [GE Healthcare CT DICOM Conformance Statements](http://www.gehealthcare.com/usen/interoperability/dicom/products/ct_dicom.html)
- [Philips MRI DICOM Conformance Statements](http://www.healthcare.philips.com/main/about/Connectivity/dicom_statements/mri_statements.wpd)

Compilations:
- <http://svn.sourceforge.jp/svnroot/pgctn/pgctn/trunk/main_tree/dicomviewer/univiewer/dcmdict.txt>

### Types of DICOM files

#### Little-endian vs. big-endian

A DICOM file may use either little-endian or big-endian [byte order](https://fileformats.archiveteam.org/wiki/Endianness) for certain representations of numbers. Little-endian is more common.

#### Explicit VR vs. Implicit VR

A DICOM file may use either Explicit VR or Implicit VR format. VR stands for Value Representation.

Explicit VR means that each attribute has its data type stored in the file.

Implicit VR means that the attribute types are not stored in the file. The decoder will have to use a data dictionary of its own to figure them out.

From [part 5 of the standard, section 7](https://dicom.nema.org/medical/dicom/current/output/chtml/part05/chapter_7.html), an attribute is stored so:

- Group and element number, 2 bytes each.
- Explicit VR: two letters for the type. For `AE AS AT CS DA DS DT FL FD IS LO LT PN SH SL SS ST TM UI UL US` the length follows in 2 bytes; for all other types 2 empty bytes and then the length in 4 bytes.
- Implicit VR: the length in 4 bytes, no letters.
- The value. The length counts only the value and is always even. A length of FFFFFFFF means that the end is marked by a closing element (group FFFE).

#### With header vs. Without header

When stored on disk, DICOM files are supposed to begin with a header, though not all of them do. Files with a header are sometimes called Part 10 files.

When a header is present, the file begins with a 128-byte preamble that is usually set to all zero bytes, but which may be used for application-specific purposes. The next 4 bytes are the ASCII signature "DICM". Following the signature is a set of "Group 2" attributes, in little-endian, explicit-VR format. After the Group 2 attributes is the main part of the file, using the format given by the Transfer Syntax UID (0002,0010) attribute. ("Transfer Syntax" is the DICOM term for "file format".)

Files without a header usually use Implicit VR, little-endian format.

#### Modality

One of the most important attributes in a DICOM file is Modality (0008,0060). It indicates the type of data stored in the file, and often corresponds to the type of machine that created the file. For example, a modality of "MR" means MRI, and "US" means ultrasound. Different modalities have different required attributes, and may have different conventions for how to display images contained in the file, etc.

### Pixels

The pixels are attribute (7FE0,0010). Others tell how to read them: (0028,0010) rows, (0028,0011) columns, (0028,0002) samples per pixel, (0028,0004) colour kind, (0028,0006) whether colours are mixed (0) or in planes (1), (0028,0100) to (0028,0103) bits allocated, bits stored, highest bit, and whether numbers have a sign.

Packed pixels have the length FFFFFFFF. Inside is a list of items, each FFFE,E000 with a length of 4 bytes: first a table of the places of the pictures, which can be empty, then the pieces of packed data, and at the end FFFE,E0DD ([section A.4](https://dicom.nema.org/medical/dicom/current/output/chtml/part05/sect_A.4.html)).

In [run-length files](https://dicom.nema.org/medical/dicom/current/output/chtml/part05/chapter_G.html) a picture starts with 16 numbers of 4 bytes: the number of segments and the place of each, counted from the first of these numbers. A segment holds one byte of every pixel: one colour, and with 16 bits the high bytes and the low bytes apart, high bytes first. The packing is PackBits: 0 to 127 is followed by that number + 1 plain bytes; -1 to -127 repeats the next byte 1 - number times.

### Image formats

If a DICOM file contains image data, it contains either a single image, or a video clip (usually composed of multiple still images all having the same size and color format). There is an extension called [Papyrus](https://fileformats.archiveteam.org/wiki/Papyrus_(DICOM_extension)) that can store multiple different images in a single file.

The image format is determined by attribute (0002,0010): Transfer Syntax UID. If there is no such attribute, the image is uncompressed. Defined formats include:
- [Run-length encoding](https://fileformats.archiveteam.org/wiki/Run-length_encoding): UID 1.2.840.10008.1.2.5
- [DEFLATE](https://fileformats.archiveteam.org/wiki/DEFLATE): UID 1.2.840.10008.1.2.1.99
- [JPEG](../j/jpeg.md) (lossy): UID 1.2.840.10008.1.2.4.50, etc.
- [Lossless JPEG](../l/lossless-jpeg.md): UID 1.2.840.10008.1.2.4.57, etc.
- [JPEG-LS](../j/jpeg-ls.md): UID 1.2.840.10008.1.2.4.80 and .81
- [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000): UID 1.2.840.10008.1.2.4.90, etc.
- [MPEG-2](https://fileformats.archiveteam.org/wiki/MPEG-2): UID 1.2.840.10008.1.2.4.100, etc.
- [MPEG-4 AVC/H.264](https://fileformats.archiveteam.org/wiki/H.264): UID 1.2.840.10008.1.2.4.102, etc.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DICOM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DICOM), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/dicom.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dicom.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 116
- [im: `coders/dcm.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dcm.c)
- [DICOM Part 10](https://dicom.nema.org/medical/dicom/current/output/chtml/part10/chapter_7.html)
- [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM)
