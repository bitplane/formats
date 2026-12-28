---
id: ccitt-group-3
name: "CCITT Group 3"
also_known_as: ["T.4", "G3", "Fax3"]
kinds: ["fax or scanned page"]
extensions: ["g3", "gp3"]
mime_types: ["image/g3fax"]
platforms: []
developers: ["CCITT", "ITU"]
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: "CCITT Group 3"
  pronom: ["x-cmp/14"]
  wikidata: []
  loc: []
  dexvert: ["faxGroup3"]
opened_by: "library"
status: researched
needs: []
---

# CCITT Group 3

CCITT Group 3 is a lossless compressed data format for bi-level images. It is also known as T4, T.4, Fax3, Group 3, G3, or ITU-T Fax Group 3. It is one of the formats used by [fax machine](https://fileformats.archiveteam.org/wiki/fax_machine)s. It is usually embedded in another image file format such as [TIFF](../t/tiff.md), but can be stored in a file by itself.

It comes in two main varieties: so-called 1-dimensional and 2-dimensional (though both are used on 2-dimensional images). The 1-dimensional variety uses [Modified Huffman](https://fileformats.archiveteam.org/wiki/Modified_Huffman) (MH) compression, and the 2-dimensional variety uses [Modified READ](https://fileformats.archiveteam.org/wiki/Modified_READ) (MR) compression.

## How to recognise it

There is no signature. Files are often told by the extension `.g3` only.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| One-dimensional (MH) | 1980 | Each line is packed alone with fixed codes for run lengths | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCITT_Group_3), [Wikipedia](https://en.wikipedia.org/wiki/Group_4_compression) |
| Two-dimensional (MR) | not found | Most lines are stored as the difference from the line above | as above |
| T.4 (11/88), (03/93), (07/96) | 1988 to 1996 | Older texts of the standard | [ITU](https://www.itu.int/rec/T-REC-T.4/en) |
| T.4 (07/03) | July 2003 | The text in force | as above |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads and writes |
| netpbm g3topbm | decodes the picture |
| wuimg | decodes the picture |
| GIMP | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| Konvertor (Windows, closed) | reads `.gp3`, by its own list, under the name "Fax Group3" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [ITU-T Recommendation T.4](https://www.itu.int/rec/T-REC-T.4/en), all versions
### More links
- RFC 1494: Equivalences between 1988 X.400 and RFC-822 Message Bodies
- RFC 2159: A MIME Body Part for FAX
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names `.gp3`

## Samples

- [dexvert samples: faxGroup3](https://sembiance.com/fileFormatSamples/image/faxGroup3/)
- [G31D.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FG31D.TIF), [G32D.TIF](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FTIFF%2FG32D.TIF): TIFF files packed this way, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

There is no original program: the method was written as a standard for fax machines.

## Related formats

- [CCITT Group 4](../c/ccitt-group-4.md): the next method, which drops the one-dimensional lines
- [TIFF](../t/tiff.md): compression codes 2, 3 and 32771 are kinds of this packing
- [SPIFF](../s/spiff.md) and PDF can also hold it
- [T.38 fax stream](../t/t-38-fax.md): fax calls over the internet

## Technical specification

From the ArchiveTeam wiki and Wikipedia. A picture has only black and white, and is stored as runs of white and black. The one-dimensional kind packs each line alone, with Huffman codes for the lengths of the runs. The two-dimensional kind uses that lines are often much like the line above. Codes mark the end of a line. A bare file says nothing about the width or height.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Fax](https://en.wikipedia.org/wiki/Fax) (Recommendation T.4)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CCITT_Group_3), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/faxGroup3.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/faxGroup3.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 149
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
