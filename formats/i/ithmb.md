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

Not recorded yet.

## Versions and variants

Older files have plain pixels, and newer ones have JPEG pictures (ArchiveTeam wiki). The layout differs from one iPod or iPhone to another.

## What opens it

| Program | What it does |
|---|---|
| [ithmbrdr](https://github.com/cyianor/ithmbrdr) | reads files of the third iPod nano |
| [Keith's iPod Photo Reader](https://github.com/kebwi/Keiths_iPod_Photo_Reader) | reads files of many iPods |
| XnView | named in its format list, depth unknown |
| iThmb Converter, Ultra File Opener, CompuClever iThmb Viewer, Konvertor, Tom's Editor and Viewer | closed programs listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Discussion on converting iThmb files](https://discussions.apple.com/thread/2640386?start=0&tstart=0)
- [What is iThmb format](http://www.ithmbconverter.com/en/help/welcome-to-ithmb-converter/what-is-ithmb-format/)
- [Hacking iThmb file format](http://forums.ilounge.com/ipod-classic-legacy-ipods/110066-hacking-ithmb-file-format.html)

- [Keith's notes about the format](https://raw.githubusercontent.com/kebwi/Keiths_iPod_Photo_Reader/master/README.txt)

## Samples

- Many iThmb files can be found by searching the web for ["index of" ipod photo cache](https://www.google.com/search?q=%22index+of%22+ipod+photo+cache).

## Original software

- iPod and iPhone; iTunes makes the files

## Related formats

None recorded yet.

## Technical specification

From ithmbrdr: no header. Equal-sized pictures follow one another, and the number in the file's name (such as `F1067`) tells the size. Files of the third iPod nano have 720 by 480 pixels, with brightness and colour stored apart.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/IPod>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IThmb), CC0
- <https://github.com/cyianor/ithmbrdr>
- [ithmbrdr](https://github.com/cyianor/ithmbrdr)
