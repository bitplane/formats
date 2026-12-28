---
id: hemera-photo-object
name: "Hemera Photo-Object"
also_known_as: []
kinds: ["raster"]
extensions: ["hpi"]
mime_types: []
platforms: []
developers: ["Hemera Technologies"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "Hemera Photo-Object"
  pronom: []
  wikidata: ["Q71264900"]
  loc: []
  dexvert: ["hpi"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Hemera Photo-Object

Hemera Photo-Object is a raster image format used by Hemera Technologies in their clip art software titles.

Hemera's Photo-Objects image format is similar to other formats sometimes referred to as images with transparency or images that have an associated Mask or Alpha Channel. Unlike typical photographic quality image formats that support transparency, Hemera's Photo-Object image format (.HPI) uses little disk space which allows thousands of images to be contained on a single CD-ROM.

Hemera's Photo-Objects are totally background independent meaning that each image can be placed on top of any other background. You can drag and drop the image into your wordprocessor, presentations program, or graphics application or use the Export Wizard included with Photo-Objects.  (source: <https://web.archive.org/web/20001210081300/http://www.hemera.com/products/whatspo.htm)>

Turns out the HPI Photo-Object format is simply a JFIF with an attached PNG mask. A perl script has been written to convert the format to its base [JPEG](../j/jpeg.md) & [PNG](../p/png.md) formats. (source: <https://etgdesign.com/programming/hpi-extractor)>

Hemera Technologies bought rights to all Corel Photos, Clipart in the year 2000,  (source: <https://web.archive.org/web/20000815203202/http://www.corel.com/news/2000/july/july_17_2000.htm)> and the successor (well, by [me](https://fileformats.archiveteam.org/wiki/User:MihaiPopa7)) is [JPEGT](../j/jpegt.md).

## How to recognise it

Files begin with `89 48 50 49 0D 0A 1A 0A` (`.HPI`; TrID, from 2,051 files).

Names other tools give it: `Hemera Photo-Object Image bitmap`, `deark: hpi`, `Hemera Photo Image :hpi:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the photo (JPEG) and the mask (PNG) |
| XnView | named in its format list, depth unknown |
| [HPI Extractor](https://etgdesign.com/programming/hpi-extractor) | Perl script that takes out both parts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [Hemera 100 000 Photo ClipArt 7 CDs Set](https://archive.org/details/Hemera_100_000_Photo_ClipArt_7_CDs_Set_WinMac_2002_Eng)
- [dexvert samples: hpi](https://sembiance.com/fileFormatSamples/image/hpi/)

## Original software

- [Hemera Photo Object](https://archive.org/details/hemera-photo-object-2006) (2006), archive.org
- [Hemera 100,000 Photo ClipArt](https://archive.org/details/Hemera_100_000_Photo_ClipArt_7_CDs_Set_WinMac_2002_Eng) (2002), archive.org

## Related formats

- [HTA (Hemera)](../h/hta-hemera.md): thumbnails from the same programs

## Technical specification

From deark: little-endian. An 8-byte signature, 4 bytes, and then the position and length of a JPEG picture and of a PNG mask. If the mask's length is 0, there is none.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hemera_Photo-Object), CC0
- [deark: `modules/misc.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 189
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hemera Photo-Object Image bitmap)
