---
id: photo-cd
name: "Photo CD"
also_known_as: []
kinds: ["raster"]
extensions: ["pcd"]
mime_types: []
platforms: []
developers: ["Eastman Kodak"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Photo CD"
  pronom: ["fmt/211"]
  wikidata: []
  loc: []
  dexvert: ["pcd"]
opened_by: "library"
status: researched
needs: []
---

# Photo CD

Kodak Photo CD (PCD) is an image file format that was used by products and services which developed photographs by digitizing them and writing them to a CD.

Photo CD files combine six different resolution versions of the original image into a single compressed file.

Designed for 35 mm photography, the original Photo CD Master disc can hold about 100 images, or four, 24-exposure rolls of film. The images are stored using the Photo YCC color encoding metric, developed by Kodak, which stores data at multiple levels of resolution in units called IMAGE PAC files. (source: <https://web.archive.org/web/19961227013151/http://www.kodak.com/digitalImaging/aboutPhotoCD/aboutPCD5.shtml>)

## How to recognise it

The ASCII string "`PCD_IPI`" appears in the file, usually(?) at offset 2048.

Names other tools give it: `Kodak PhotoCD bitmap`, `piped photocd sequence (photocd_pipe)`, `Kodak Photo CD :pcd:`.

## Versions and variants

| Kind | What it holds | Source |
|---|---|---|
| Image Pac | one photograph at up to five or six sizes | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/photocd/egff.htm) |
| Photo CD Pro | the same with a larger 6144x4096 picture | ArchiveTeam wiki; [pcdtojpeg](https://pcdtojpeg.sourceforge.io/Home.html) calls it 64Base |
| Overview Pac | small copies of every picture on the disc; begins `PCD_OPA` | same; [TrID's definition list](https://mark0.net/soft-trid-deflist.html) |

PRONOM: [fmt/211](https://pronom.nationalarchives.gov.uk/fmt/211), Kodak Photo CD Image.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads the 768x512 picture only |
| ImageMagick | reads all sizes up to 3072x2048 and writes |
| netpbm hpcdtoppm pcdovtoppm | decodes the picture |
| ffmpeg | decodes the picture |
| abydosconvert | decodes the picture |
| pcdtojpeg | reads every size up to 6144x4096 and all compression classes; keeps bright areas that other programs lose; by its author's account |
| XnView | named in its format list, depth unknown |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Photo_CD)
- [Kodak Photo CD web page](http://www.kodak.com/go/photocd)
- [Kodak Image Pac Learning (archived)](https://web.archive.org/web/19991013140924/http://kodak.com/US/en/digital/dlc/book2/chapter4/imgpacp1.shtml)
- [Kodak Photo CD File Format Summary](https://www.fileformat.info/format/photocd/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Encyclopedia of Graphics File Formats Chapter on PCD](https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n543/mode/2up)
- [PCD Developers Info](http://tedfelix.com/PhotoCD/PCDDeveloper.html)

## Samples

- <https://web.archive.org/web/20150518113241/http://www.fileformat.info/format/photocd/sample/index.htm> (archived copy) (file uses a [PICT](../p/pict.md) wrapper)
- [Kodak PhotoCD Sampler Disc Image](https://archive.org/details/Kodak_PhotoCD_Photo_Sampler_Eastman_Kodak_Company_1991)
- [dexvert samples: pcd](https://sembiance.com/fileFormatSamples/image/pcd/)
- [IMAGE.PH](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FKODAKPH%2FIMAGE.PH), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [KQP](../p/pegasus-pic.md): Konica's rival photo-on-disk format

## Technical specification

The header with the text `PCD_IPI` is at byte 2048. Three small sizes are stored plain. The larger ones are stored as Huffman-coded differences from the next smaller size, blown up. Colour is Kodak's PhotoYCC, with brightness at full size and the two colour channels at half size.

What the ArchiveTeam wiki says:

### Structure

Main image (called "Base") is located at 0x30000 and is in 512x768 resolution, uncompressed and YUV color space.
List of resolutions:

```
192x128
384x256
768x512
1536x1024
3072x2048
6144x4096
```

First 3 resolutions are not encoded and are used as thumbnails. 1536x1024 image needs to be Huffman decompressed and its elements added to each corresponding pixel of 768x512 image upscaled to 1536x1024. 
The same with higher resolutions. 6144x4096 might be stored in a separate file.

### Converting PCD to other formats

PCD files contain multiple resolutions and have other subtitles that tools must be aware of. [This page](http://www.tedfelix.com/PhotoCD/PCDSoftware.html) discusses tool support, and recommends [pcdtojpeg](http://pcdtojpeg.sourceforge.net/Home.html) over [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick), which had flaws at that time. It seems that later versions of ImageMagick have dealt with the colour blow-out issues.

Note that, when converting PCD files using ImageMagick, you must manually select the resolution layer you want. e.g.

```
$ convert BlownJohn.pcd[0] BlownJohn-0.png
$ convert BlownJohn.pcd[1] BlownJohn-1.png
$ convert BlownJohn.pcd[2] BlownJohn-2.png
$ convert BlownJohn.pcd[3] BlownJohn-3.png
$ convert BlownJohn.pcd[4] BlownJohn-4.png
$ convert BlownJohn.pcd[5] BlownJohn-5.png
$ convert BlownJohn.pcd[6] BlownJohn-6.png
$ convert BlownJohn.pcd[7] BlownJohn-7.png
$ convert BlownJohn.pcd[8] BlownJohn-8.png
```

However, examining the results, we can see that some of these are the same:

```
$ ls -l BlownJohn-?.png
     52322  BlownJohn-0.png
     52322  BlownJohn-1.png
    191840  BlownJohn-2.png
    707221  BlownJohn-3.png
   2476659  BlownJohn-4.png
   9668328  BlownJohn-5.png
  28572165  BlownJohn-6.png
  28572165  BlownJohn-7.png
  28572165  BlownJohn-8.png
```

i.e. (0,1) are identical, as are (6,7,8), with (1) being the lowest resolution and (6) being the highest. This is consistent with the six resolutions that should be present in the PCD. For the highest resolution, use this:

```
$ convert BlownJohn.pcd[6] BlownJohn.png
```

The [pcd2html](https://web.archive.org/web/20121130071319/http://fam-tille.de/debian/pcd2html.html) (archived copy) tool may also be useful.

### Libraries

- [PCD unit for Delphi/Lazarus](https://github.com/Xelitan/PCD-reader-for-Delphi-Lazarus-Free-Pascal) - library in Pascal

## Open questions and notes

- Pillow reads only the 768 by 512 base picture
- ImageMagick reads the larger sizes
- Kodak never published the format; the encyclopedia says it threatened people who tried to work it out. Open readers go back to the program hpcdtoppm.
- `.pcd` is also a [Pfaff embroidery pattern](../p/pfaff-pc-designer-embroidery.md).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Photo_CD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Photo_CD), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pcd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 242
- [pillow: `src/PIL/PcdImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PcdImagePlugin.py)
- [ImageMagick: `coders/pcd.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pcd.c)
- <https://www.fileformat.info/format/photocd/egff.htm>
- <https://pcdtojpeg.sourceforge.io/Home.html>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
