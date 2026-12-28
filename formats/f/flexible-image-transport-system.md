---
id: flexible-image-transport-system
name: "Flexible Image Transport System"
also_known_as: ["FITS"]
kinds: ["scientific or geospatial"]
extensions: ["fits", "fts", "fit"]
mime_types: ["image/fits", "application/fits"]
platforms: []
developers: ["IAU FITS Working Group"]
first_released: "1981"
date_basis: "sourced"
registry_ids:
  just_solve: "Flexible Image Transport System"
  pronom: ["x-fmt/383"]
  wikidata: []
  loc: ["fdd000317"]
  dexvert: ["fits"]
opened_by: "library"
status: researched
needs: []
---

# Flexible Image Transport System

FITS is the standard format of astronomy, for pictures from telescopes, tables and other measurements. It has been in use since 1981, and new versions stay able to read old files.

## How to recognise it

Valid FITS files start with `SIMPLE`, two spaces, `=`, 20 spaces and `T`; the `T` is the 30th character.

The common FITS file extensions are `.fits` and (less often) `.fts`.

The `image/fits` and `application/fits` MIME types were registered in [RFC 4047](http://www.ietf.org/rfc/rfc4047.txt).

Names other tools give it: `Flexible Image Transport System`, `FITS image data`, `application/fits`, `Flexible Image Transport System :fits:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| first | 1981 | | [Wikipedia: FITS](https://en.wikipedia.org/wiki/FITS) |
| NOST 100-1.0 | June 1993 | | [Wikipedia: FITS](https://en.wikipedia.org/wiki/FITS) |
| NOST 100-2.0 | March 1999 | | [Wikipedia: FITS](https://en.wikipedia.org/wiki/FITS) |
| 2.1b | December 2005 | 64-bit whole numbers | [Wikipedia: FITS](https://en.wikipedia.org/wiki/FITS) |
| 3.0 | July 2008 | | NASA |
| 4.0 | July 2016 | the current one; edited text August 2018 | NASA |

[PSRFITS](https://fileformats.archiveteam.org/wiki/PSRFITS) is a kind for pulsar data. PRONOM: [x-fmt/383](https://pronom.nationalarchives.gov.uk/x-fmt/383).

## What opens it

| Program | What it does |
|---|---|
| CFITSIO (C) and Astropy (Python) | specialist libraries, listed by NASA's FITS Support Office |
| Pillow | reads, including GZIP_1 compressed pictures |
| ImageMagick | reads and writes the plain picture part only |
| Netpbm `fitstopnm` | converts to PNM |
| GDAL | reads and writes |
| ffmpeg, OpenImageIO | decode the picture |
| [FITS Liberator](https://github.com/esoobservatory/fitsliberator) | makes viewable pictures from FITS files |
| GIMP, XnView, Konvertor, EMAN 2 | listed by the ArchiveTeam wiki or dexvert |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FITS Standard](https://fits.gsfc.nasa.gov/fits_standard.html), NASA: version 4.0 and older ones
- [FITS File Format Summary](https://www.fileformat.info/format/fits/egff.htm), Encyclopedia of Graphics File Formats
- [Library of Congress: FITS](https://www.loc.gov/preservation/digital/formats/fdd/fdd000317.shtml)
- [FORMAT.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FFITS%2FFORMAT.TXT): draft of the NOST standard, November 1991, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [FITS_BAS.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FFITS%2FFITS_BAS.TXT): basics of the format, updated February 1996, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- See the [FITS support office](http://fits.gsfc.nasa.gov).
- There are some more samples [here](http://chandra.harvard.edu/photo/openFITS/), along with a nice tutorial on how to process the FITS images.
- [dexvert samples: fits](https://sembiance.com/fileFormatSamples/image/fits/)
- [SWP05569.FIT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFITS%2FSWP05569.FIT), [SPLIT.FIT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFITS%2FSPLIT.FIT), [MARBLES.FIT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FFITS%2FMARBLES.FIT), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A file is made of blocks of 2,880 bytes. The header is text, in lines of 80 characters without line breaks. The numbers after it are big-endian whole or floating-point numbers.

- A header line has the keyword in its first 8 characters, then `= ` and the value; a `/` starts a comment. The line `END` ends the header, which is filled up with spaces to a full block. The data starts with the next block and is filled up too.
- `BITPIX` tells the kind of number: 8 is a byte without sign, 16, 32 and 64 whole numbers with sign, -32 and -64 floating point. `NAXIS` is the number of dimensions, `NAXIS1` the width, `NAXIS2` the height.
- The first row is usually shown at the bottom.
- The true value is `BZERO` + `BSCALE` × the stored one; without these keywords nothing changes. Numbers of 16 bits without sign are stored so, with `BZERO` = 32768.

From the [FITS standard](https://fits.gsfc.nasa.gov/fits_standard.html) and [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FitsImagePlugin.py), which leaves out `BZERO` and `BSCALE`.

What the ArchiveTeam wiki says:

### General description

FITS (Flexible Image Transport System) is a heavily-used and well-standardised format for storing astronomical data.  It can store both images and tables, and has basic but flexible support for metadata.

The format is fundamentally rather simple; indeed it is simple enough that a basic reader can be constructed with a relatively small amount of effort, but this is rarely necessary, since there are readers and writers for a broad range of scientific programming languages.

The metadata is stored as a list of key-value pairs, with the keys being up to eight characters long, and the values up to 70 characters.  There are some standards, and several conventions, for the choices of keyword.  These conventions generally interoperate well, but readers should be aware that collisions are possible.

The format has been standardised in a sequence of papers in the journal Astronomy and Astrophysics, and a set of conventions for header metadata has been developed, over a number of years.

[PSRFITS](https://fileformats.archiveteam.org/wiki/PSRFITS) is a particular variety of FITS for storing pulsar data, as used, for instance, in the SETI@Home project to analyze such data for possible evidence of extraterrestrial intelligence.

### Other information

The format is summarised in [Wikipedia](https://en.wikipedia.org/wiki/FITS), which includes some history of the format.

For further information, see:
- Version 3 of FITS is described in  (source: William D Pence, L Chiappetti, Clive G Page, R A Shaw and E Stobie, Definition of the Flexible Image Transport System (FITS), version 3.0, Astronomy and Astrophysics, 524, A42+ (2010) doi:10.1051/0004-6361/201015362, (ADS bibcode: [1981A&AS...44..363W](http://adsabs.harvard.edu/abs/1981A&AS...44..363W))), and this document has been approved by the [IAU's](http://en.wikipedia.org/w/index.php?title=International_Astronomical_Union&oldid=520671540) [FITS Working Group](http://fits.gsfc.nasa.gov/iaufwg/iaufwg.html).  The document is also available [online](http://fits.gsfc.nasa.gov/standard30/fits_standard30.pdf).
- The `image/fits` and `application/fits` MIME types were registered in [RFC 4047](http://www.ietf.org/rfc/rfc4047.txt).
- Further information, including libraries and file samples, is available at the [FITS support office](http://fits.gsfc.nasa.gov)
- [FITS File Format Summary](https://www.fileformat.info/format/fits/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q1428303>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Flexible_Image_Transport_System), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/fits.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fits.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 160
- [pillow: `src/PIL/FitsImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/FitsImagePlugin.py)
- [NASA: FITS Standard](https://fits.gsfc.nasa.gov/fits_standard.html)
- [Wikipedia: FITS](https://en.wikipedia.org/wiki/FITS)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
