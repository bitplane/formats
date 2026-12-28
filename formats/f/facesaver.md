---
id: facesaver
name: "FaceSaver"
also_known_as: []
kinds: ["raster"]
extensions: ["face", "fac", "fs", "txt"]
mime_types: []
platforms: []
developers: ["Metron Computerware"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "FaceSaver"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faceSaver"]
opened_by: "library"
status: researched
needs: ["original software"]
---

# FaceSaver

FaceSaver is a text format for small portrait photographs, sent by e-mail and kept in a database. It was used for photographs of people at USENIX conferences from 1987 on. A file has the person's name and address, and then the picture in grey as hexadecimal digits.

## How to recognise it

Files usually begin with `FirstName:` (TrID). Later lines begin with `PicData:` and `Image:`.

Names other tools give it: `FaceSaver bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `fstopgm` | converts to PGM; tells you how to stretch pictures whose pixels are not square |
| Netpbm `pgmtofs` | writes |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| [face2ppm](https://git.sr.ht/~milobanks/face2ppm) | converts to PPM |
| abydosconvert | decodes the picture |
| XnView | lists "FaceServer", but the ArchiveTeam wiki says that it cannot open these files |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [FaceSaver File Format Summary](https://www.fileformat.info/format/face/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Some format description](http://www.textfiles.com/programming/FORMATS/face.pro)
- [Promotional info](http://www.metron.com/FaceSaver/)
- [1992 discussion about converting this format](https://web.archive.org/web/20151028075124/http://www.graphicsgroups.com/1-graphics-misc/0ef8c095e2f6459a.htm)
- [Adding your face](https://web.archive.org/web/20050415105324/http://plan9.bell-labs.com/wiki/plan9/Adding_your_face/index.html)
- [fstopgm man page; Linux/Unix command to convert FaceSaver to PGM](http://netpbm.sourceforge.net/doc/fstopgm.html)
- [FACE.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FFACE%2FFACE.TXT): the description by Lou Katz, who made the format, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [facedsp.cpio.Z](http://annex.corestack.com/files/3b1/osu_archive/att7300/graphics/facedsp.cpio.Z) → gil, lenny
- [Sprite developer pictures](https://github.com/OSPreservProject/sprite/tree/e96c03abb319964e69cd21577d724ee83a950a9c/docs/pictures)
- <http://web.mit.edu/Graphics/src/xloadimage/sample/jimf.face>
- [dexvert samples: faceSaver](https://sembiance.com/fileFormatSamples/image/faceSaver/)

## Original software

None found. In December 2026 archive.org was searched for "FaceSaver". A site of the maker was not found; facesaver.com belongs to others.

## Related formats

- [FlexiSIGN design](../f/flexisign.md) shares the ending `.fs`

## Technical specification

What the ArchiveTeam wiki says:

### Editors' notes

Many image format lists include something called "Usenix FaceServer" format. Is this another name for FaceSaver, or a transcription error, or a different format? Note that XnView claims to support FaceServer format, but is unable to open FaceSaver files.
### The file

By Lou Katz, who made the format. The file is ASCII text: some lines about the person, an empty line, then the picture.

| Line | Contents |
|---|---|
| `FirstName:`, `LastName:`, `E-mail:`, `Telephone:`, `Company:`, `Address1:`, `Address2:`, `CityStateZip:`, `Date:` | about the person; all may be missing |
| `PicData:` | needed: width, height and bits per pixel of the stored picture |
| `Image:` | needed: the width, height and bits per pixel it should have with square pixels |

The picture is written in hexadecimal digits, 8 bits per pixel, each row from left to right and the rows from bottom to top. Most pictures have 108 pixels across that are not square, and would have 96 if they were. The brightness was stretched to the full range.

## Open questions and notes

Netpbm's manual says that FaceSaver is a trademark of Metron Computerware of Oakland, California.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FaceSaver>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FaceSaver), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/faceSaver.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/faceSaver.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 452
- [Netpbm: fstopgm](https://netpbm.sourceforge.net/doc/fstopgm.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FaceSaver bitmap)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
