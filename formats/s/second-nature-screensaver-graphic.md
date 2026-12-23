---
id: second-nature-screensaver-graphic
name: "Second Nature Screensaver Graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["snx"]
mime_types: []
platforms: []
developers: []
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Second Nature Screensaver Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["snx", "secondNatureSlideShow"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Second Nature Screensaver Graphic

Second Nature Screensaver Graphic (SNX) is the format used for image files used by the Second Nature screensaver program. Some SNX files are just [JPEG](../j/jpeg.md) files wrapped with a custom header which software like IrfanView can view. Others are of an unknown format with no known converter.

## How to recognise it

Names other tools give it: `Second Nature Slide Show`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark and IrfanView | partial: only the files that wrap a JPEG; "others are of an unknown format with no known converter" |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | partial: reads only the .cat slide show collections, whose slides are ordinary JPEGs; not the .snx pictures |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Software download and reviews](https://download.cnet.com/Second-Nature-Screen-Saver/3000-2257_4-10079348.html)
- [Another download/review site](https://second-nature-screen-saver-update.software.informer.com/4.4/)
- [Forum discussion about accessing/converting these files](https://answers.microsoft.com/en-us/windows/forum/windows_10-files/convert-snx-image-files-second-nature/fec32ad8-b354-4044-a3bb-f7ffbea0d012)

## Samples

- [dexvert samples: snx](https://sembiance.com/fileFormatSamples/image/snx/)
- [dexvert samples: secondNatureSlideShow](https://sembiance.com/fileFormatSamples/image/secondNatureSlideShow/)

## Original software

- Second Nature screen saver discs (1999); Windows; viewer; the format owner's own
- Where: several Second Nature discs on archive.org, for example Sky Raiders (1999)
- Best starting point available: only a viewer or converter

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the discs would also be a large source of samples
- Other work: PNGCrushCS open issue #1075 (Second Nature screensaver graphic (SNX))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Second_Nature_Screensaver_Graphic), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1697
- <https://archive.org/details/SecondNatureScreenSaverSkyRaiders>
