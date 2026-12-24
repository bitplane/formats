---
id: ithmb
name: "IThmb"
also_known_as: []
kinds: ["raster"]
extensions: ["ithmb"]
mime_types: []
platforms: ["iPod", "iOS"]
developers: ["Apple"]
first_released: "~2004"
date_basis: "estimate, with a sourced limit of >=2001"
registry_ids:
  just_solve: "IThmb"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# IThmb

iThmb is a format used in iOS to store thumbnail versions of images (such as in the photo library). Pictures are converted to this format when imported into devices such as iPhones and iPads, and are intended and optimized for viewing on those devices and nowhere else, but users sometimes seek a means of exporting them to other systems if they have pictures on an iOS device and no longer have other copies of them elsewhere.
Older ITHMB files were uncompressed and used YUV colorspace. Newer ones use JPEG compression.

## How to recognise it

The uncompressed files have no signature. Their names have the form `F1067_1.ithmb`, where the first number stands for the size and layout of the pictures.

## Versions and variants

Older files have plain pixels, and newer ones have JPEG pictures (ArchiveTeam wiki). The layout differs from one iPod or iPhone to another.

## What opens it

| Program | What it does |
|---|---|
| [ithmbrdr](https://github.com/cyianor/ithmbrdr) | reads files of the third iPod nano |
| [Keith's iPod Photo Reader](https://github.com/kebwi/Keiths_iPod_Photo_Reader) | reads files of many iPods |
| XnView | named in its format list, depth unknown |
| iThmb Converter, Ultra File Opener, CompuClever iThmb Viewer, Konvertor, Tom's Editor and Viewer | closed programs listed by the ArchiveTeam wiki |
| [libgpod](https://github.com/neuschaefer/libgpod) | C library for iPods; reads and writes the uncompressed kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Discussion on converting iThmb files](https://discussions.apple.com/thread/2640386?start=0&tstart=0)
- [What is iThmb format](http://www.ithmbconverter.com/en/help/welcome-to-ithmb-converter/what-is-ithmb-format/)
- [Hacking iThmb file format](http://forums.ilounge.com/ipod-classic-legacy-ipods/110066-hacking-ithmb-file-format.html)

- [Keith's notes about the format](https://raw.githubusercontent.com/kebwi/Keiths_iPod_Photo_Reader/master/README.txt)
- [libgpod: `itdb_device.c`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/itdb_device.c) (table of sizes and layouts for each iPod) and [`itdb_artwork.c`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/itdb_artwork.c) (reader)
- [iOpenPod: notes on the pixel layouts](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/ithmb/pixel-formats.md), which compare several readers

## Samples

- Many iThmb files can be found by searching the web for ["index of" ipod photo cache](https://www.google.com/search?q=%22index+of%22+ipod+photo+cache).

## Original software

- iPod and iPhone; iTunes makes the files

## Related formats

- [iPod Photo Database](../i/ipod-photo-database.md): the file that says where each picture starts and how large it is

## Technical specification

From ithmbrdr: no header. Equal-sized pictures follow one another, and the number in the file's name (such as `F1067`) tells the size. Files of the third iPod nano have 720 by 480 pixels, with brightness and colour stored apart.

**Layouts, from libgpod.** The number in the file's name stands for a size and a layout:

- iPod photo: 1009 (42×30), 1015 (130×88), 1016 (140×140) and 1017 (56×56) in RGB565; 1013 (220×176) in RGB565 with the high byte first, turned by 90 degrees; 1019 (720×480) in UYVY.
- iPod video: 1015 (130×88), 1024 (320×240), 1028 (100×100), 1029 (200×200) and 1036 (50×41) in RGB565; 1019 as above.
- First and second iPod nano: 1027 (100×100), 1031 (42×42) and 1032 (42×37) in RGB565; 1023 (176×132) in RGB565 with the high byte first.
- iPod classic and third nano: 1024 (320×240), 1055 and 1068 (128×128), 1060 (320×320), 1061 (56×56) and 1066 (64×64) in RGB565; 1067 (720×480) with separate planes.
- Fourth and fifth nano: 1024 (320×240), 1055, 1056 and 1068 (128×128), 1066 (64×64), 1071, 1073 and 1084 (240×240), 1074 (50×50), 1078 and 1079 (80×80), 1083 (240×320) and 1087 (384×384) in RGB565. A comment gives 1081 (640×480) as JPEG.
- iPod touch and iPhone: 3005 (320×320), 3006 (56×56), 3007 (88×88), 3004 (56×55), 3008 (640×480), 3009 (160×120) and 3011 (80×79) in RGB555; 3001 (256×256), 3002 (128×128) and 3003 (64×64) in RGB555 with a special order of the points. 3004 and 3006 are filled up to 8,192 bytes, 3007 to 16,384.

RGB565 and RGB555 have 2 bytes for each point, the low byte first unless stated otherwise. Red has the highest bits.

UYVY has four bytes for two points: blue difference, brightness of the first, red difference, brightness of the second. Layout 1019 stores all even rows first and then all odd rows.

Layout 1067 has 720×480 bytes of brightness, then 360×240 of blue difference and 360×240 of red difference. The record is longer than that: 691,200 bytes in all, and the use of the last 172,800 is not certain.

In the special order the square is cut into four quarters, stored in the order top left, bottom left, top right, bottom right. Each quarter is cut again in the same way, down to single points.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/IPod>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IThmb), CC0
- [ithmbrdr](https://github.com/cyianor/ithmbrdr)
- [libgpod: `itdb_device.c`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/itdb_device.c)
- [`itdb_artwork.c`](https://github.com/neuschaefer/libgpod/blob/0dda196286f5e42be89f0b870abd9278213989a5/src/itdb_artwork.c)
- [iOpenPod: notes on the pixel layouts](https://github.com/TheRealSavi/iOpenPod/blob/a03fa8d44f1d90c7281723aa54321c08608937fe/docs/research/ithmb/pixel-formats.md)
