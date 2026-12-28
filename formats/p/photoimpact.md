---
id: photoimpact
name: "PhotoImpact"
also_known_as: []
kinds: ["raster"]
extensions: ["ufo", "ufp"]
mime_types: []
platforms: ["Windows"]
developers: ["Ulead Systems, Corel"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of sample files on the disc of PhotoImpact SE 3.02"
registry_ids:
  just_solve: "PhotoImpact"
  pronom: []
  wikidata: ["Q75540713"]
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# PhotoImpact

PhotoImpact is a raster graphics editor developed by Ulead Systems, later owned by Corel.

It has several associated file formats, the most notable of which seems to be its .ufo (Ulead File for Objects format) graphics format. UFO format is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

## How to recognise it

A Microsoft compound file, so it begins `D0 CF 11 E0 A1 B1 1A E1`. TrID also expects a stream called `LtfHeader`.

## Versions and variants

| Program version | Date | Source |
|---|---|---|
| 3 | 1996 | [Wikipedia](https://en.wikipedia.org/wiki/Ulead_PhotoImpact) |
| 4 | 1997 | same |
| 5 | 1999 | same |
| 6 | 2000 | same |
| 7 | 2001 | same |
| 8 | 2002 | same |
| X3, the last | 2008 | same |

Whether the file changed between them is not recorded. Wikipedia also names a second format, UFP. No description of a `.ufp` file was found.

## What opens it

| Program | What it does |
|---|---|
| PaintShop Pro | opens `.ufo`, says Corel; the program was not tried |
| Photopea | says it opens `.ufo`; runs in the browser; closed source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Ulead PhotoImpact](https://en.wikipedia.org/wiki/Ulead_PhotoImpact)
- [PhotoImpact website](https://www.paintshoppro.com/en/products/photoimpact/)

## Samples

- [Ulead PhotoImpact 4.2](https://archive.org/details/Ulead_PhotoImpact_4.2_-_Windows95-NT_UleadENG-FRE-DE) (CD image from archive.org) → ISO IMAGE → Samples/Samples/.../*.ufo
- Random .ufo files found on the web: <https://web.archive.org/web/20191223093708/http://www.saumingps.edu.hk/plprw/> (archived copy), <http://www.vitaled.com.tw/images/products/> and <http://sabera.persiangig.com/image/Post/Religion/> (both dead links, no archived copy found)
- Five `.ufo` files on the disc of [PhotoImpact 3.0](https://archive.org/details/PI3CANON), in `SAMPLES`: `BUBBLES`, `BALLOON`, `BUNGALOW`, `SKIERS` and `TREES`. They were unpacked for this page
- 18 `.ufo` files on the disc of [PhotoImpact SE 3.02](https://archive.org/details/ulead-photo-impact-se-v-3.02): 12 in `SAMPLES/SAMPLES` and 6 in `SAMPLES/TUTORIAL`
- 91 on the disc of [PhotoImpact 5](https://archive.org/details/ulead-photo-impact-v-5-multi-lang-2000): 50 frames in `Data/Frmmask` and 41 files below `Data/WcsData`
- 197 on the disc of [PhotoImpact 11](https://archive.org/details/ulead-photoimpact-11): 129 in `Frames/Frmmask` and 68 in `Stamps`

The files of the last three discs were seen in the lists of contents only.

## Original software

- [PhotoImpact 3.0](https://archive.org/details/PI3CANON) (1996) for Windows. The program was not run
- [PhotoImpact 4.2](https://archive.org/details/Ulead_PhotoImpact_4.2_-_Windows95-NT_UleadENG-FRE-DE), the CD image itself. It was not opened for this page
- [PhotoImpact SE 3.02](https://archive.org/details/ulead-photo-impact-se-v-3.02) (1997), [5](https://archive.org/details/ulead-photo-impact-v-5-multi-lang-2000) (2000, several languages), [a download of 2004](https://archive.org/details/tucows_194911_Ulead_PhotoImpact), [10](https://archive.org/details/ulead-photoimpact-10-chinese-cd) (2005, Chinese), [11](https://archive.org/details/ulead-photoimpact-11) and [12 SE](https://archive.org/details/photo-impact-12-se) (2006), all for Windows

None of these was opened for this page.

## Related formats

- [Imageiio/imaginfo (Ulead)](../i/imageiio-imaginfo.md)
- Compression: Microsoft compound document

## Technical specification

A Microsoft compound file. Corel says it can hold several objects, as a PSD file holds layers.

The layout below was worked out for this page from five files that came with PhotoImpact 3.0. A script unpacked all their pictures: 46 objects with their masks came out right and used every byte. Later versions weren't tested. Numbers have the low byte first.

**Streams**

| Stream | Content |
|---|---|
| `LtfHeader` | size of the page |
| `LtfMainImage` | the background. It has one colour in all five files |
| `LtfPreviewImage` | a small picture of the whole page |
| `LtfObjectList` | the names of the objects |
| `OS-0`, `OS-1` and so on | one storage for each object, with the streams `ObjectData`, `ObjectImage` and `ObjectMask0` |

**LtfHeader**, 656 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of this stream, 656 |
| 4 | 4 | `LTF` and a zero byte |
| 16 | 4 | width in pixels |
| 20 | 4 | height in pixels |
| 24 | 4 | pixels per inch across, times 10,000 |
| 28 | 4 | pixels per inch down, times 10,000 |

`LtfObjectList` has the number of objects twice, 4 bytes each. Then come records of 192 bytes, one more than there are objects. A record begins with the name of its object, such as `Obj-1`; the last one has no name. `ObjectData` has 1,316 bytes: its size (4), then the name.

**Pictures** (`LtfMainImage`, `LtfPreviewImage` and `ObjectImage`):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | bytes in a row: width × 3, without padding |
| 4 | 4 | number of rows |
| 8 | 4 | size of a block when unpacked |
| 12 | 4 | bytes of the last block that aren't used |
| 16 | 4 | number of blocks |
| 20 | | the blocks, each with its packed size (4) and the data |

The rows run from top to bottom, and a pixel is red, green, blue. The packing works on whole pixels. A byte n of 128 or more means that the next pixel is repeated n − 127 times. A smaller n means that n + 1 pixels follow as they are.

**ObjectMask0** begins with the place of the object on the page, x and y, then its width and height, 4 bytes each with sign. The mask follows in the same form as a picture, but with 1 byte for each pixel. 255 is solid. The other values between 0 and 255 let the background through.

## Open questions and notes

- NConvert lists a second PhotoImpact format, `.upi`. FILExt says that it holds a picture and its editing details. No description was found, so it has no page of its own.

## Sources

- Date: the oldest `.ufo` file on the disc of [PhotoImpact SE 3.02](https://archive.org/details/ulead-photo-impact-se-v-3.02) is dated 10 November 1995
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoImpact), CC0
- <https://photopea.com/tuts/open-ufo-files-without-photoimpact>
- <https://www.paintshoppro.com/en/pages/ufo-file/>
- <https://archive.org/details/Ulead_PhotoImpact_4.2_-_Windows95-NT_UleadENG-FRE-DE>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Ulead PhotoImpact Object(s))
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 450
- <https://filext.com/file-extension/UPI>
- [PhotoImpact 3.0](https://archive.org/details/PI3CANON): the five sample files
