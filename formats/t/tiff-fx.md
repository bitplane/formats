---
id: tiff-fx
name: "TIFF-FX"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["tif", "tiff", "tfx"]
mime_types: ["image/tiff-fx"]
platforms: []
developers: []
first_released: "<=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "TIFF-FX"
  pronom: ["fmt/156"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# TIFF-FX

The TIFF-FX (TIFF for Fax eXtended) specification defines a family of [TIFF](../t/tiff.md) profiles (subformats) intended for use with internet fax systems. Notably, it defines TIFF compression types 9 (T.85 [JBIG](../j/jbig.md)) and 10 (T.43 JBIG), and photometric interpretation type 10 (T.42 ITU L*a*b*). An "extensions" document defines compression type 34715 ([JBIG2](../j/jbig2.md)).

TIFF-FX is apparently sometimes called TIFX. It was developed in part by Xerox, and may also be known by names similar to Xerox Internet Fax File Format.

## How to recognise it

Not recorded yet.

## Versions and variants

| Version | Date | Source |
|---|---|---|
| first | March 1998 | [RFC 2301](https://www.rfc-editor.org/rfc/rfc2301) |
| revised | February 2005 | [RFC 3949](https://www.rfc-editor.org/rfc/rfc3949) |

The profiles are listed below. PRONOM has one entry, [fmt/156](https://pronom.nationalarchives.gov.uk/fmt/156).

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- RFC 3949: TIFF-FX (2005)
  - RFC 2301: TIFF-FX (1998, obsolete)
- RFC 3950: image/tiff-fx MIME Sub-type Registration (2005)
  - RFC 3250: image/tiff-fx MIME Sub-type Registration (2002, obsolete)
- [TIFF-FX Extension Set 1](http://tools.ietf.org/html/draft-ietf-fax-tiff-fx-extension1-01) (2001, draft)
- [TIFF-FX Extensions 1](http://tools.ietf.org/html/draft-ietf-fax-tiff-fx-extension1-00) (2000, draft)
- [ITU-T Rec. T.42](http://www.itu.int/rec/T-REC-T.42/en): ITU L*a*b*
- [ITU-T Rec. T.43](http://www.itu.int/rec/T-REC-T.43): Colour and gray-scale FAX coding scheme
- [ITU-T Rec. T.44](http://www.itu.int/rec/T-REC-T.44/en): Mixed Raster Content
- [ITU-T Rec. T.85](http://www.itu.int/rec/T-REC-T.85): JBIG FAX application profile
- RFC 2306: TIFF - F Profile for Facsimile
- [TIFF Class F specification](http://cool.conservation-us.org/bytopic/imaging/std/tiff-f.html) (1990-04-29, First revision)

### More links

- [Adobe, Xerox tiff slows Internet fax standard](http://www.itworld.com/article/2795500/enterprise-software/adobe--xerox-tiff-slows-internet-fax-standard.html) (2001 article)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)
- [TIFF Class F](../t/tiff-class-f.md): the older fax kind, now one of its profiles
- [JBIG](../j/jbig.md) and [JBIG2](../j/jbig2.md): ways of packing

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Profiles

- Profile S: Minimal Black-and-White Fax Profile
- Profile F: Extended Black-and-White Fax Profile. Also known as TIFF-F or TIFF Class F.
- Profile J: Lossless JBIG Black-and-White Fax Profile. Based on [JBIG](../j/jbig.md) and T.85.
- Profile C: Base Color Fax Profile. Based on [JPEG](../j/jpeg.md) and T.42.
- Profile L: Lossless Color Profile. Based on [JBIG](../j/jbig.md) and T.43.
- Profile M: [Mixed Raster Content](https://fileformats.archiveteam.org/wiki/Mixed_Raster_Content) Profile. Based on T.44.
- Profile T: Lossy and Lossless [JBIG2](../j/jbig2.md) (abandoned?)

## Open questions and notes

- the plain fax and JPEG profiles only: neither table has JBIG, and none of the three rebuilds the layered (MRC) profiles

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TIFF-FX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIFF-FX), CC0
- [pillow: `src/PIL/TiffImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/TiffImagePlugin.py)
- <https://www.rfc-editor.org/rfc/rfc3949.txt>
