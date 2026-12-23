---
id: jpeg-2000-codestream
name: "JPEG 2000 codestream"
also_known_as: ["JPC (LuraWave)"]
kinds: ["raster"]
extensions: ["j2k", "j2c", "jpc"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG 2000 codestream"
  pronom: []
  wikidata: []
  loc: ["fdd000138"]
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# JPEG 2000 codestream

JPEG 2000 codestream (also known as J2K, J2C, or JPEG 2000 Part 1, Core Coding System) is the [wavelet-based](https://fileformats.archiveteam.org/wiki/Wavelet_compression) compressed image format defined in Part 1 of the [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000) standard. Both lossy and lossless compression are supported.

It may appear in a file by itself, but it was designed to be embedded in [JP2](../j/jp2.md) or another file format.

## How to recognise it

There is no official filename extension, but .j2k and .j2c are commonly used.

| Format | LoCFDD |
|---|---|
| Core Coding System | [fdd000138](https://www.loc.gov/preservation/digital/formats/fdd/fdd000138.shtml) |
| Core Coding, Lossless Compression | [fdd000139](https://www.loc.gov/preservation/digital/formats/fdd/fdd000139.shtml) |
| Core Coding, Lossy Compression | [fdd000140](https://www.loc.gov/preservation/digital/formats/fdd/fdd000140.shtml) |
| Core Coding, Profile 0 | [fdd000194](https://www.loc.gov/preservation/digital/formats/fdd/fdd000194.shtml) |
| Core Coding, Profile 1 | [fdd000196](https://www.loc.gov/preservation/digital/formats/fdd/fdd000196.shtml) |
| Core Coding, Profile 3 | [fdd000211](https://www.loc.gov/preservation/digital/formats/fdd/fdd000211.shtml) |
| Core Coding, Profile 4 | [fdd000213](https://www.loc.gov/preservation/digital/formats/fdd/fdd000213.shtml) |
| Core Coding, BIIF Profile | [fdd000170](https://www.loc.gov/preservation/digital/formats/fdd/fdd000170.shtml) |
| Core Coding, NDNP Profile | [fdd000192](https://www.loc.gov/preservation/digital/formats/fdd/fdd000192.shtml) |

Files start with bytes `FF 4F FF 51`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Refer to [JPEG 2000](https://fileformats.archiveteam.org/wiki/JPEG_2000)

## Documentation

- [JPEG 2000 Committee Drafts](http://old.jpeg.org/jpeg2000/CDs15444.html) → [fcd15444-1.pdf](http://old.jpeg.org/public/fcd15444-1.pdf)
- [ITU-T Rec.T.800](http://www.itu.int/rec/T-REC-T.800/en): JPEG 2000: Core coding system (not free to download)
- [ISO/IEC 15444-1](http://www.iso.org/iso/home/store/catalogue_ics/catalogue_detail_ics.htm?csnumber=37674) (not free to download)
- [ISO/IEC 15444-1:2004/Amd 1:2006](http://www.iso.org/iso/home/store/catalogue_tc/catalogue_detail.htm?csnumber=41719): Profiles for digital cinema applications (not free to download)
- [ISO/IEC 15444-1:2004/Amd 2:2009](http://www.iso.org/iso/home/store/catalogue_tc/catalogue_detail.htm?csnumber=52174): Extended profiles for cinema and video production and archival applications (not free to download)
- [ISO/IEC 15444-1:2004/Amd 3:2010](http://www.iso.org/iso/home/store/catalogue_tc/catalogue_detail.htm?csnumber=53333): Profiles for broadcast applications (not free to download)
- [BIIF Profile for JPEG 2000](http://www.gwg.nga.mil/ntb/baseline/docs/bpj2k01/ISOJ2K_profile.pdf)
- [JPEG 2000 Profile for the National Digital Newspaper Program](http://www.loc.gov/ndnp/guidelines/docs/NDNP_JP2HistNewsProfile.pdf) (NDNP Profile)

### More links

- [JPEG 2000](https://en.wikipedia.org/wiki/JPEG_2000)
- [JPEG 2000 web site](http://www.jpeg.org/jpeg2000/)
- [JPEG 2000 Part 1 web site](http://www.jpeg.org/jpeg2000/j2kpart1.html)

## Samples

- <http://www.openjpeg.org/index.php?menu=samples>
- <http://www.opf-labs.org/format-corpus/jp2k-formats/balloon.j2c>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A JPEG 2000 codestream uses a variant of [JPEG](../j/jpeg.md) format, with a nearly identical system of markers and segments. (Note that the container formats used by JP2 and other JPEG 2000 file formats are completely different.)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_2000>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG_2000_codestream), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 225
