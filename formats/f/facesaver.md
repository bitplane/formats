---
id: facesaver
name: "FaceSaver"
also_known_as: []
kinds: ["raster"]
extensions: ["face", "fac", "fs", "txt"]
mime_types: []
platforms: []
developers: []
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "FaceSaver"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faceSaver"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# FaceSaver

FaceSaver is a format for saving images in the form of an [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) text file for distribution. It is unrelated to the [Remington FaceSaver pre-shave powder](http://www.target.com/p/remington-facesaver-pre-shave-powder/-/A-12768838). Images are 8 bits per pixel, stored in hexified manner (which takes twice the bits... or more if it's got extra delimiters like commas and 0x prefixes... which there aren't in this case, though there are some newlines, but finding some actual sample files to see the details of the format is surprisingly difficult these days as online face databases have generally been converted to more modern formats like [JPEG](../j/jpeg.md) or [GIF](../g/gif.md)). There are also some header lines.

Pictures of attendees at USENIX conferences were taken in this format starting 1987 and stored in a public database.

## How to recognise it

One of the header lines begins with "`PicData:`", and another with "`Image:`".

Names other tools give it: `FaceSaver bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm fstopgm | decodes the picture |
| abydosconvert | decodes the picture |
| fstopgm | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pgmtofs, fstopgm
- [face2ppm](https://git.sr.ht/~milobanks/face2ppm)

## Documentation

### More links

- [FaceSaver File Format Summary](https://www.fileformat.info/format/face/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Some format description](http://www.textfiles.com/programming/FORMATS/face.pro)
- [Promotional info](http://www.metron.com/FaceSaver/)
- [1992 discussion about converting this format](https://web.archive.org/web/20151028075124/<http://www.graphicsgroups.com/1-graphics-misc/0ef8c095e2f6459a.htm)>
- [Adding your face](https://web.archive.org/web/20050415105324/<http://plan9.bell-labs.com/wiki/plan9/Adding_your_face/index.html)>
- [fstopgm man page; Linux/Unix command to convert FaceSaver to PGM](http://netpbm.sourceforge.net/doc/fstopgm.html)

## Samples

- [facedsp.cpio.Z](http://annex.corestack.com/files/3b1/osu_archive/att7300/graphics/facedsp.cpio.Z) → gil, lenny
- [Sprite developer pictures](https://github.com/OSPreservProject/sprite/tree/e96c03abb319964e69cd21577d724ee83a950a9c/docs/pictures)
- <http://web.mit.edu/Graphics/src/xloadimage/sample/jimf.face>
- [dexvert samples: faceSaver](https://sembiance.com/fileFormatSamples/image/faceSaver/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Editors' notes

Many image format lists include something called "Usenix FaceServer" format. Is this another name for FaceSaver, or a transcription error, or a different format? Note that XnView claims to support FaceServer format, but is unable to open FaceSaver files.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FaceSaver>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FaceSaver), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/faceSaver.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/faceSaver.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 452
