---
id: dng
name: "DNG"
also_known_as: []
kinds: ["camera raw"]
extensions: ["dng"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "DNG"
  pronom: ["fmt/436", "fmt/152", "fmt/437", "fmt/438", "fmt/730", "fmt/1841", "fmt/1842", "fmt/1943"]
  wikidata: []
  loc: ["fdd000188"]
  dexvert: ["dng"]
opened_by: "library"
status: researched
needs: []
---

# DNG

DNG (Digital Negative) is a digital camera raw image format developed by Adobe and released in 2004. Adobe also released a free DNG converter at this time which is continually being updated with compatible [RAW](https://fileformats.archiveteam.org/wiki/RAW) file types. DNG is an extension of [TIFF](../t/tiff.md) 6.0 and is compatible with [TIFF/EP](../t/tiff-ep.md).

Adobe intends for DNG to become an archival file type, creating an open standard for [RAW](https://fileformats.archiveteam.org/wiki/RAW) files. 

[Metadata](https://fileformats.archiveteam.org/wiki/Metadata) can be written directly into a DNG file.

## How to recognise it

TIFF tag 50706 ("DNGVersion") is present. However, some files containing this tag would be better identified as a specific [raw camera format](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

Names other tools give it: `TIFF image data`.

## Versions and variants

| Version | Date | PRONOM | Source |
|---|---|---|---|
| 1.0 | September 2004 | [fmt/436](https://pronom.nationalarchives.gov.uk/fmt/436) | ArchiveTeam wiki |
| 1.1 | February 2005 | [fmt/152](https://pronom.nationalarchives.gov.uk/fmt/152) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.2 | May 2008 (wiki: April) | [fmt/437](https://pronom.nationalarchives.gov.uk/fmt/437) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.3 | June 2009 | [fmt/438](https://pronom.nationalarchives.gov.uk/fmt/438) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.4 | September 2012 (wiki: June) | [fmt/730](https://pronom.nationalarchives.gov.uk/fmt/730) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.5 | May 2019 | [fmt/1841](https://pronom.nationalarchives.gov.uk/fmt/1841) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.6 | December 2021 | [fmt/1842](https://pronom.nationalarchives.gov.uk/fmt/1842) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |
| 1.7 | June 2023; 1.7.1 in September | [fmt/1943](https://pronom.nationalarchives.gov.uk/fmt/1943) | [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative) |

Version 1.7 added JPEG XL compression.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| netpbm cameratopam | decodes the picture |
| LibRaw | decodes the picture |
| abydosconvert | decodes the picture |
| darktable_cli | separate converter |
| ImageMagick (via dexvert) | separate converter |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

Refer to [Cameras and Digital Image Sensors](https://fileformats.archiveteam.org/wiki/Cameras_and_Digital_Image_Sensors).

## Documentation

Although the DNG specification is freely available, it makes frequent reference to the [TIFF/EP](../t/tiff-ep.md) specification, which is not, although does follow some [TIFF/EP](../t/tiff-ep.md) specs like SubIFD trees.

- [Digital Negative Specification, Version 1.7.0.0](https://helpx.adobe.com/content/dam/help/en/photoshop/pdf/DNG_Spec_1_7_0_0.pdf) (2023-06) [fmt/1943](https://pronom.nationalarchives.gov.uk/fmt/1943)
- [Digital Negative Specification, Version 1.6.0.0](https://helpx.adobe.com/content/dam/help/en/photoshop/pdf/dng_spec_1_6_0_0.pdf) (2021-12) [fmt/1842](https://pronom.nationalarchives.gov.uk/fmt/1842)
- [Digital Negative Specification, Version 1.5.0.0](https://web.archive.org/web/20191211020918/https://wwwimages2.adobe.com/content/dam/acom/en/products/photoshop/pdfs/dng_spec_1.5.0.0.pdf) (2019-05; from archive.org) [fmt/1841](https://pronom.nationalarchives.gov.uk/fmt/1841)
- [Digital Negative Specification, Version 1.4.0.0](https://web.archive.org/web/20151028165215/http://wwwimages.adobe.com/www.adobe.com/content/dam/Adobe/en/products/photoshop/pdfs/dng_spec_1.4.0.0.pdf) (2012-06; from archive.org) [fmt/730](https://pronom.nationalarchives.gov.uk/fmt/730)
- [Digital Negative Specification, Version 1.3.0.0](http://web.archive.org/web/20100525075805/http://www.adobe.com/products/dng/pdfs/dng_spec_1_3_0_0.pdf) (2009-06; from archive.org) [fmt/438](https://pronom.nationalarchives.gov.uk/fmt/438)
- [Digital Negative Specification, Version 1.2.0.0](http://web.archive.org/web/20090521113533/http://www.adobe.com/products/dng/pdfs/dng_spec_1_2_0_0.pdf) (2008-04; from archive.org) [fmt/437](https://pronom.nationalarchives.gov.uk/fmt/437)
- [Digital Negative Specification, Version 1.1.0.0](http://web.archive.org/web/20070323050148/http://www.adobe.com/products/dng/pdfs/dng_spec.pdf) (2005-02; from archive.org) [fmt/152](https://pronom.nationalarchives.gov.uk/fmt/152)
- [Digital Negative Specification, Version 1.0.0.0](http://web.archive.org/web/20041204034106/http://www.adobe.com/products/dng/pdfs/dng_spec.pdf) (2004-09; from archive.org) [fmt/436](https://pronom.nationalarchives.gov.uk/fmt/436)

### More links

- [Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative)
- [DNG resources from Adobe](http://www.adobe.com/products/photoshop/extend.displayTab2.html)
- [Barry Pearson's DNG articles and links](http://www.barrypearson.co.uk/articles/dng/index.htm)
- [DNG: The Pros, Cons, and Myths of the Adobe Raw File Format](http://petapixel.com/2015/12/08/dng-the-pros-cons-and-myths-of-the-adobe-raw-file-format/)
- [What You Need to Know About Adobe’s DNG File Format](http://www.lightstalking.com/adobe-dng/)

## Samples

- <http://allaboutwindowsphone.com/features/item/18984_Nokia_Lumia_1020_RAW_camera_ca.php>
- <http://conversations.nokia.com/2013/10/29/another-nokia-first-digital-negatives-raw-dng-lumia/>
- <http://www.slack.co.uk/slack/Download.html>
- <http://www.kenrockwell.com/leica/m9/sample-photos-3.htm>
- [dexvert samples: dng](https://sembiance.com/fileFormatSamples/image/dng/)

## Original software

- Adobe DNG Converter, free; writes the format

## Related formats

- [CinemaDNG](https://fileformats.archiveteam.org/wiki/CinemaDNG)
- [DNG camera profile](https://fileformats.archiveteam.org/wiki/DNG_camera_profile)
- [TIFF/EP](../t/tiff-ep.md)

## Technical specification

From the DNG 1.7 specification: a TIFF file with extra tags. The raw picture is stored either as the sensor saw it, with one colour per pixel (CFA, 32803), or with all colours at each pixel (LinearRaw). Tags such as ColorMatrix1 tell a program how to turn the camera's own colours into standard ones, and every DNG file in colour must have it.

"Digital negative" is also used as a general name for any raw picture from a camera.

## Open questions and notes

- The Pillow plugin [raw-pillow-opener](https://pypi.org/project/raw-pillow-opener/) is tied to [rawpy 0.16.0](https://pypi.org/project/rawpy/0.16.0/) from 2020, which has ready-made builds only for Python 3.6 to 3.9

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DNG), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [libraw](https://github.com/LibRaw/LibRaw)
- [dexvert: `src/format/image/dng.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dng.js)
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [Wikipedia: Digital Negative](https://en.wikipedia.org/wiki/Digital_Negative)
- [DNG specification 1.7](https://helpx.adobe.com/content/dam/help/en/photoshop/pdf/DNG_Spec_1_7_0_0.pdf)
