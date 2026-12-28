---
id: sony-mavica-411
name: "Sony Mavica 411"
also_known_as: []
kinds: ["raster"]
extensions: ["411"]
mime_types: []
platforms: []
developers: ["Sony"]
first_released: "<=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Sony Mavica 411"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mavicaThumbnail"]
opened_by: "library"
status: researched
needs: []
---

# Sony Mavica 411

Sony Mavica .411 format is a thumbnail image format produced by Sony Mavica cameras. It is a [raw bitmap](../r/raw-bitmap.md) format, with no headers or identifying information. The image is always 64×48 pixels, and uses YUV color.

The .411 extension is probably derived from the 4:1:1 style of chroma subsampling.

## How to recognise it

"411" files are exactly 4608 bytes in size. Apparently, the filename often starts with "MVC-".

Names other tools give it: `Mavica Thumbnail :411:`.

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm 411toppm | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Javica](https://geocities.ws/mikeyshivas/javica.html) [2](http://web.archive.org/web/20021030171750/http://www.geocities.com/siliconvalley/hills/3140/javica.html)

- [Sony Mavica 411 to PPM file converter](https://web.archive.org/web/20121024081908/http://alumnus.caltech.edu/~sla/411toppm.html) (archived copy) (origin of Netpbm's 411toppm)

## Documentation

- [netpbm: `411toppm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/ppm/411toppm.c), with notes on the layout

## Samples

- <http://www.asciipr0n.com/~drew/mavica/>
- [Index containing .411 files](https://web.archive.org/web/20100613235658/http://chem.wisc.edu/deptfiles/clc/MISC/new%20building%20pix/)
- [MVC-004S.411](https://web.archive.org/web/20180723030917/https://edresources.wikispaces.com/file/view/MVC-004S.411)
- [dexvert samples: mavicaThumbnail](https://sembiance.com/fileFormatSamples/image/mavicaThumbnail/)

## Original software

The cameras write the files themselves. These disks belong to them:

- [Digital Mavica MVC-FD5, floppy disk](https://archive.org/details/sony_digital_mavica_floppy_mvc_df5): files of August 1997, an installer that came with the camera
- [Digital Mavica, demo](https://archive.org/details/mavica-demo): for Windows

That these disks have a program for the small pictures is not proven.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md)

## Technical specification

64x48 pixels with no header. Every four pixels take six bytes: four brightness values, then one U and one V value for all four. Sony did not publish the layout. Steve Allen worked it out for the netpbm program.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Sony_Mavica_411>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sony_Mavica_411), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 268
- <https://netpbm.sourceforge.net/doc/411toppm.html>
- <https://sourceforge.net/p/netpbm/code/HEAD/tree/advanced/converter/ppm/411toppm.c>
