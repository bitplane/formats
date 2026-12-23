---
id: jp2
name: "JP2"
also_known_as: []
kinds: ["raster"]
extensions: ["jp2"]
mime_types: ["image/jp2"]
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "JP2"
  pronom: ["x-fmt/392"]
  wikidata: []
  loc: ["fdd000143"]
  dexvert: ["jpeg2000"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# JP2

JP2 is the baseline image file format defined by the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard. It encapsulates a [JPEG 2000 codestream](../j/jpeg-2000-codestream.md).

## How to recognise it

| Format | PRONOM | LoCFDD |
|---|---|---|
| JP2 | [x-fmt/392](https://pronom.nationalarchives.gov.uk/x-fmt/392) | [fdd000143](https://www.loc.gov/preservation/digital/formats/fdd/fdd000143.shtml) |
| JP2, Lossless |  | [fdd000167](https://www.loc.gov/preservation/digital/formats/fdd/fdd000167.shtml) |
| JP2, Lossy |  | [fdd000168](https://www.loc.gov/preservation/digital/formats/fdd/fdd000168.shtml) |
| JP2, Profile 0 |  | [fdd000195](https://www.loc.gov/preservation/digital/formats/fdd/fdd000195.shtml) |
| JP2, Profile 1 |  | [fdd000197](https://www.loc.gov/preservation/digital/formats/fdd/fdd000197.shtml) |
| JP2, Profile 3 |  | [fdd000212](https://www.loc.gov/preservation/digital/formats/fdd/fdd000212.shtml) |
| JP2, Profile 4 |  | [fdd000214](https://www.loc.gov/preservation/digital/formats/fdd/fdd000214.shtml) |
| JP2, BIIF Profile |  | [fdd000169](https://www.loc.gov/preservation/digital/formats/fdd/fdd000169.shtml) |
| JP2, NDNP Profile |  | [fdd000193](https://www.loc.gov/preservation/digital/formats/fdd/fdd000193.shtml) |

JP2 files begin with bytes `00 00 00 0c 6a 50 20 20 0d 0a 87 0a ?? ?? ?? ?? 66 74 79 70 6a 70 32 20`.

Note that some Adobe applications (most notably [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)) produce [JPX](../j/jpx.md) (JPEG 2000 Part 2) images that erroneously use the above byte sequence, which makes them (superficially) indistinguishable from JP2 images.

Names other tools give it: `JPEG 2000`, `Mac JPEG 2000 bitmap (MacBinary)`, `JPEG-2000 Code Stream bitmap`, `JPEG 2000 codestream`, `image/jp2`, `image/x-jp2-codestream`, `image/jpm`, `image/jpx`, `piped j2k sequence (j2k_pipe)`, `deark: jpeg2000`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| JP2 (JPEG 2000 part 1) | not given | [x-fmt/392](https://pronom.nationalarchives.gov.uk/x-fmt/392) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| deark | decodes the picture |
| netpbm jpeg2ktopam | decodes the picture |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| wuimg | decodes the picture |
| grk_decompress | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | needs a closed or Windows-only part |
| noesis (run by dexvert, win7) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

See also [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000).
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Jpylyzer](http://jpylyzer.openpreservation.org/): JP2 validator and property extractor
Note also that the [jpylyzer manual](http://jpylyzer.openpreservation.org/userManual.html) includes a detailed breakdown of the JP2 format structure.
- [Compute compression ratio for all JP2s in directory tree (shell script)](https://gist.github.com/bitsgalore/eeff2b7dd2e44a5f6195)
- [RAIS Image Server: An IIIF-compliant, 100% open source tile server for JP2 images](https://github.com/uoregon-libraries/rais-image-server)

## Documentation

- [ISO/IEC 15444-1 Annex I: JP2 file format syntax](http://old.jpeg.org/public/15444-1annexi.pdf)
- [ITU-T Rec. T.800](http://www.itu.int/rec/T-REC-T.800/en) (not free to download)
- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) → [fcd15444-1.pdf](http://old.jpeg.org/public/fcd15444-1.pdf)
- [Updated ICC profile support, bit depth  and resolution clarifications](http://www.itu.int/rec/T-REC-T.800-201303-P!Amd6/en) - 2013 amendment to the filespec that extends support of ICC profiles and clarifies use of resolution fields in JP2
- [Updated ICC profile support, bit depth  and resolution clarifications](http://www.itscj.ipsj.or.jp/sc29/open/29view/29n12288t.doc) - August 2011 draft of above amendment (freely available)
- [BIIF Profile for JPEG 2000](http://www.gwg.nga.mil/ntb/baseline/docs/bpj2k01/ISOJ2K_profile.pdf)
- [JPEG 2000 Profile for the National Digital Newspaper Program](http://www.loc.gov/ndnp/guidelines/docs/NDNP_JP2HistNewsProfile.pdf) (NDNP Profile)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)
- [Is JPEG-2000 a Preservation Risk?](http://blogs.loc.gov/digitalpreservation/2013/01/is-jpeg-2000-a-preservation-risk/)
- [JP2 entries in OPF File Format Risk Registry](http://wiki.opf-labs.org/display/TR/JP2) - describes some issues with (older versions of) the format spec and issues with specific implementations
- [Six ways to decode a lossy JP2](http://www.openplanetsfoundation.org/blogs/2014-09-26-six-ways-decode-lossy-jp2)
- [Example JP2 profiles](http://wiki.opf-labs.org/display/JP2/Example+JP2+profiles) (types of JP2s used by different institutions)
- [Online demonstrator](http://xooyoozoo.github.io/yolo-octo-bugfixes/)- shows quality differences between similarly-sized images in [JPEG](../j/jpeg.md), JP2, [WebP](../w/webp.md) and [BPG](../b/bpg.md) formats
- [JP2 Format Preservation Assessment (British Library)](http://wiki.dpconline.org/images/4/4b/JP2_Assessment_v1.2_external.pdf)
- [Catching and potentially reporting apparent compressed bitstream errors](https://groups.google.com/forum/#!topic/openjpeg/X0wun3QwIoY)
- [JPEG2000 Is Slow … Or Is It?](http://blog.hexagongeospatial.com/jpeg2000-quirks/)

## Samples

- [Jp2k test corpus](https://github.com/openpreserve/format-corpus/tree/master/jp2k-test) - annotated set of images, primarily intended to demonstrate specific preservation risks
- [Jpylyzer test files](https://github.com/openpreserve/jpylyzer-test-files) - annotated set of images, primarily intended as test dataset in support of jpylyzer development. Includes many (deliberately) corrupted files.
- [JPEG 2000 sample images](https://github.com/openpreserve/format-corpus/tree/master/jp2k-formats) - sample files for each format in the JPEG 2000 format family
- [openjpeg-data](https://github.com/uclouvain/openjpeg-data) - all files required to run the openjpeg test suite, includes many badly corrupted files
- [dexvert samples: jpeg2000](https://sembiance.com/fileFormatSamples/image/jpeg2000/)

## Original software

None recorded yet.

## Related formats

- [GeoJP2](../g/geojp2.md) is an extension of the JP2 format which allows one to include geospatial metadata in georeferenced JP2 images.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_2000>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JP2), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers) ffmpeg decoder/demuxer list
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/jpeg2000.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jpeg2000.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 226
