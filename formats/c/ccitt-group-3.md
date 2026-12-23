---
id: ccitt-group-3
name: "CCITT Group 3"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["g3"]
mime_types: ["image/g3fax"]
platforms: []
developers: []
first_released: "~1980"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "CCITT Group 3"
  pronom: ["x-cmp/14"]
  wikidata: []
  loc: []
  dexvert: ["faxGroup3"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# CCITT Group 3

CCITT Group 3 is a lossless compressed data format for bi-level images. It is also known as T4, T.4, Fax3, Group 3, G3, or ITU-T Fax Group 3. It is one of the formats used by [fax machine](https://fileformats.archiveteam.org/wiki/fax_machine)s. It is usually embedded in another image file format such as [TIFF](https://fileformats.archiveteam.org/wiki/TIFF), but can be stored in a file by itself.

It comes in two main varieties: so-called 1-dimensional and 2-dimensional (though both are used on 2-dimensional images). The 1-dimensional variety uses [Modified Huffman](https://fileformats.archiveteam.org/wiki/Modified_Huffman) (MH) compression, and the 2-dimensional variety uses [Modified READ](https://fileformats.archiveteam.org/wiki/Modified_READ) (MR) compression.

## How to recognise it

Names other tools give it: `Fax G3 :fax:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads and writes |
| netpbm g3topbm | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): g3topbm, pbmtog3
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "FAX")
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [ITU-T Recommendation T.4](https://www.itu.int/rec/T-REC-T.4/en)
- [Adobe TIFF standards](https://www.adobe.io/open/standards/TIFF.html) → TIFF6.pdf, Section 10: Modified Huffman Compression - Defines a slightly simplified form of the 1-d format

### More links

- RFC 1494: Equivalences between 1988 X.400 and RFC-822 Message Bodies
- RFC 2159: A MIME Body Part for FAX

## Samples

- [dexvert samples: faxGroup3](https://sembiance.com/fileFormatSamples/image/faxGroup3/)

## Original software

None recorded yet.

## Related formats

Many of the formats listed in the [Fax formats](https://fileformats.archiveteam.org/wiki/Fax_formats) article use CCITT Group 3 compression.

In a [TIFF](https://fileformats.archiveteam.org/wiki/TIFF) file, compression codes 2, 3, and 32771 are varieties of CCITT Group 3 compression.

Other formats that can use CCITT Group 3 compression include [PDF](https://fileformats.archiveteam.org/wiki/PDF) and [SPIFF](https://fileformats.archiveteam.org/wiki/SPIFF).

- [CCITT Group 4](https://fileformats.archiveteam.org/wiki/CCITT_Group_4)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCITT_Group_3), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/faxGroup3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/faxGroup3.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 149
