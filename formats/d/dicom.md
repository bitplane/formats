---
id: dicom
name: "DICOM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dcm", "dic"]
mime_types: ["application/dicom", "image/dicom-rle"]
platforms: []
developers: []
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "DICOM"
  pronom: ["fmt/574"]
  wikidata: []
  loc: []
  dexvert: ["dicom"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# DICOM

DICOM (Digital Imaging and Communications in Medicine) is far and away the most widely-used (and probably the oldest) electronic file format in medical imaging. Nearly every device that acquires medical images – ultrasound, CT, PET, and MRI – acquires DICOM images in normal operation. There's a [20-part specification](http://medical.nema.org/standard.html) detailing the file format and its ecosystem. The IANA has assigned TCP and UDP port 104 to DICOM-related traffic.

It's kind of a big deal.

However, as with any sufficiently-adopted standard, there are splinter factions. The most common format is 2-dimensional images or "slices" that can be formed into a 3-dimensional image; however, some manufacturers have extended the standard to save 3 or even 4-dimensional images in a "mosaic" format.

The earliest versions of the standard were known as ACR/NEMA, after the American College of Radiology and National Electrical Manufacturers Association.

## How to recognise it

The most common filename extension is .dcm. Not all DICOM files have a filename extension.

DICOM files with a header have the ASCII signature "`DICM`" at byte offset 128.

Files without a header cannot be readily identified, though many begin with bytes `08 00 ?? 00`.

Names other tools give it: `DICOM medical imaging bitmap`, `Digital Imaging and Communications in Medicine File Format`, `DICOM medical imaging data`, `application/dicom`, `DICOM :dicom:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Digital Imaging and Communications in Medicine File Format | not given | [fmt/574](https://pronom.nationalarchives.gov.uk/fmt/574) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| Bio-Formats | decodes the picture |
| OIIO | decodes the picture |
| abydosconvert | decodes the picture |
| iconvert | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| noesis (run by dexvert, win7) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Software that reads DICOM files is pretty much everywhere. Most neuroimaging analysis packages have some way of importing DICOMs and turning them in to a higher-dimensional file; open-source stand-alone libraries abound, as well.

- [Pydicom](http://www.pydicom.org/)
- [dcm2nii](http://www.cabiatl.com/mricro/mricron/dcm2nii.html)
- [Grassroots DICOM](http://sourceforge.net/apps/mediawiki/gdcm/index.php?title=Main_Page)
- [Philips DICOM Viewer](http://www.healthcare.philips.com/main/about/connectivity/) For Microsoft Windows. Linked to in the sidebar of pages such as this one.
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (read-only)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [The DICOM Standard](http://medical.nema.org/standard.html)

### More links

- [DICOM home page](http://medical.nema.org/)
- [Wikipedia article](https://en.wikipedia.org/wiki/DICOM)
- [A little bit of discussion](http://www.textfiles.com/programming/FORMATS/acr-nema.txt)
- [Understanding DICOM with Orthanc](https://orthanc.chu.ulg.ac.be/book/dicom-guide.html), "a gentle, informal, high-level introduction to DICOM"
- [DICOM File Format Basics](https://www.vladsiv.com/dicom-file-format-basics/)

## Samples

- [Examples of DICOM images](http://www.aycan.de/lp/sample-dicom-images.html)
- [dexvert samples: dicom](https://sembiance.com/fileFormatSamples/image/dicom/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

#### With header vs. Without header

When stored on disk, DICOM files are supposed to begin with a header, though not all of them do. Files with a header are sometimes called Part 10 files.

When a header is present, the file begins with a 128-byte preamble that is usually set to all zero bytes, but which may be used for application-specific purposes. The next 4 bytes are the ASCII signature "DICM". Following the signature is a set of "Group 2" attributes, in little-endian, explicit-VR format. After the Group 2 attributes is the main part of the file, using the format given by the Transfer Syntax UID (0002,0010) attribute. ("Transfer Syntax" is the DICOM term for "file format".)

Files without a header usually use Implicit VR, little-endian format.

#### Modality

One of the most important attributes in a DICOM file is Modality (0008,0060). It indicates the type of data stored in the file, and often corresponds to the type of machine that created the file. For example, a modality of "MR" means MRI, and "US" means ultrasound. Different modalities have different required attributes, and may have different conventions for how to display images contained in the file, etc.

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

- reads plain, RLE, JPEG and JPEG 2000 pixels
- the last two need those libraries

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DICOM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DICOM), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/dicom.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dicom.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 116
- [im: `coders/dcm.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dcm.c)
