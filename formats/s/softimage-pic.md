---
id: softimage-pic
name: "Softimage PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["SGI IRIX", "Windows"]
developers: ["Softimage"]
first_released: "~1988"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "Softimage PIC"
  pronom: ["fmt/1167"]
  wikidata: []
  loc: []
  dexvert: ["softimage"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Softimage PIC

Softimage PIC is a raster graphics format associated with the Softimage 3D graphics software.

See [Softimage](https://fileformats.archiveteam.org/wiki/Softimage) for related formats.

## How to recognise it

PIC files begin with bytes `53 80 f6 34`, and have ASCII "`PICT`" at offset 88.

Names other tools give it: `Softimage Picture bitmap`, `Softimage :soft:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Softimage 3D Picture File Format | not given | [fmt/1167](https://pronom.nationalarchives.gov.uk/fmt/1167) |

## What opens it

| Program | What it does |
|---|---|
| OIIO | reads plain and run-length packed pictures, 8 bits for each colour; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [stb_image](https://github.com/nothings/stb/blob/master/stb_image.h)
- [Softimage "pic" file converter](http://paulbourke.net/dataformats/softimagepic/)

## Documentation

- [Softimage Wiki: PIC file format](https://web.archive.org/web/20160802085201/http://softimage.wiki.softimage.com/index.php?title=PIC_file_format) (archived copy)

### More links

- [Autodesk Softimage](https://en.wikipedia.org/wiki/Autodesk_Softimage)
- [Paul Bourke: Softimage PIC](http://paulbourke.net/dataformats/softimagepic/): the header as a C structure

## Samples

- [dexvert samples: softimage](https://sembiance.com/fileFormatSamples/image/softimage/)

## Original software

None recorded yet.

## Related formats

- [Nintendo DS texture in TGA or PIC (NNS_Tga, NNS_Pic)](../n/nintendo-ds-nns-tga.md): this picture with a texture of the console behind it

## Technical specification

High byte first. The header has the signature, a version number, an 80-byte comment, `PICT`, the width and height, the shape of a pixel and which lines are stored: none, odd, even or all. Then come one or more descriptions of colour channels. Each one says which channels it covers and how they are packed. The lines follow.

## Open questions and notes

- Softimage was shown in 1988 and first sold in January 1989, says Wikipedia.

## Sources

- Date: <https://en.wikipedia.org/wiki/Softimage_3D>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Softimage_PIC), CC0
- [oiio: `src/softimage.imageio/softimageinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/softimage.imageio/softimageinput.cpp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 414
- <http://paulbourke.net/dataformats/softimagepic/>
