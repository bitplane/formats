---
id: photo-cd
name: "Photo CD"
also_known_as: []
kinds: ["raster"]
extensions: ["pcd"]
mime_types: []
platforms: []
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Photo CD"
  pronom: ["fmt/211"]
  wikidata: []
  loc: []
  dexvert: ["pcd"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Photo CD

Kodak Photo CD (PCD) is an image file format that was used by products and services which developed photographs by digitizing them and writing them to a CD.

Photo CD files combine six different resolution versions of the original image into a single compressed file.

Designed for 35 mm photography, the original Photo CD Master disc can hold about 100 images, or four, 24-exposure rolls of film. The images are stored using the Photo YCC color encoding metric, developed by Kodak, which stores data at multiple levels of resolution in units called IMAGE PAC files. (source: <https://web.archive.org/web/19961227013151/http://www.kodak.com/digitalImaging/aboutPhotoCD/aboutPCD5.shtml)>

## How to recognise it

The ASCII string "`PCD_IPI`" appears in the file, usually(?) at offset 2048.

Names other tools give it: `Kodak PhotoCD bitmap`, `piped photocd sequence (photocd_pipe)`, `Kodak Photo CD :pcd:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Kodak Photo CD Image | not given | [fmt/211](https://pronom.nationalarchives.gov.uk/fmt/211) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| netpbm hpcdtoppm pcdovtoppm | decodes the picture |
| ffmpeg | decodes the picture |
| abydosconvert | decodes the picture |
| pcdtojpeg | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| pv (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Photo_CD)
- [Kodak Photo CD web page](http://www.kodak.com/go/photocd)
- [Kodak Image Pac Learning (archived)](https://web.archive.org/web/19991013140924/<http://kodak.com/US/en/digital/dlc/book2/chapter4/imgpacp1.shtml)>
- [Kodak Photo CD File Format Summary](https://www.fileformat.info/format/photocd/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Encyclopedia of Graphics File Formats Chapter on PCD](https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n543/mode/2up)
- [PCD Developers Info](http://tedfelix.com/PhotoCD/PCDDeveloper.html)

## Samples

- <http://cd.textfiles.com/prettywomen/IMAGES/>
- <http://www.fileformat.info/format/photocd/sample/index.htm> (file uses a [PICT](../p/pict.md) wrapper)
- [Kodak PhotoCD Sampler Disc Image](https://archive.org/details/Kodak_PhotoCD_Photo_Sampler_Eastman_Kodak_Company_1991)
- [dexvert samples: pcd](https://sembiance.com/fileFormatSamples/image/pcd/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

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

The [pcd2html](http://fam-tille.de/debian/pcd2html.html) tool may also be useful.

### Libraries

- [PCD unit for Delphi/Lazarus](https://github.com/Xelitan/PCD-reader-for-Delphi-Lazarus-Free-Pascal) - library in Pascal

## Open questions and notes

- Pillow reads only the 768 by 512 base picture
- ImageMagick reads the larger sizes

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Photo_CD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Photo_CD), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html) ffmpeg decoder/demuxer list
- [dexvert: `src/format/image/pcd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 242
- [pillow: `src/PIL/PcdImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/PcdImagePlugin.py)
