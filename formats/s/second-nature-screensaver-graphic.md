---
id: second-nature-screensaver-graphic
name: "Second Nature Screensaver Graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["snx"]
mime_types: []
platforms: ["Windows"]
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
status: researched
needs: ["date", "reverse engineering"]
---

# Second Nature Screensaver Graphic

Second Nature Screensaver Graphic (SNX) is the format used for image files used by the Second Nature screensaver program. Some SNX files are just [JPEG](../j/jpeg.md) files wrapped with a custom header which software like IrfanView can view. Others are of an unknown format with no known converter.

## How to recognise it

`.cat` slide show files begin with their own name in plain text, says PNGCrushCS. No signature is known for `.snx`.

## Versions and variants

| Extension | What it is |
|---|---|
| `.snx` | one picture; some are a JPEG with a header, others are not understood |
| `.cat` | a slide show with many JPEG pictures |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark and IrfanView | partial: only the files that wrap a JPEG; "others are of an unknown format with no known converter" |
| PNGCrushCS | reads and writes `.cat` slide shows; not `.snx` |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Software download and reviews](https://download.cnet.com/Second-Nature-Screen-Saver/3000-2257_4-10079348.html)
- [Another download/review site](https://second-nature-screen-saver-update.software.informer.com/4.4/)
- [Forum discussion about accessing/converting these files](https://web.archive.org/web/20151123224348/http://answers.microsoft.com/en-us/windows/forum/windows_10-files/convert-snx-image-files-second-nature/fec32ad8-b354-4044-a3bb-f7ffbea0d012) (archived copy)

## Samples

- [dexvert samples: snx](https://sembiance.com/fileFormatSamples/image/snx/)
- [dexvert samples: secondNatureSlideShow](https://sembiance.com/fileFormatSamples/image/secondNatureSlideShow/)

## Original software

- Second Nature screen saver discs (1999); Windows; viewer; the format owner's own
- Where: several Second Nature discs on archive.org, for example Sky Raiders (1999)
- Best starting point available: only a viewer or converter

## Related formats

- [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

A `.cat` file has a title, a catalogue number, a palette and a list of the slides with their positions and lengths, low byte first. Each slide is a 42-byte record with the size, then a JPEG. This comes only from PNGCrushCS, which worked it out from eleven files. The second kind of `.snx` is not known.

## Open questions and notes

- the discs would also be a large source of samples
- Other work: PNGCrushCS open issue #1075 (Second Nature screensaver graphic (SNX))

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Second_Nature_Screensaver_Graphic), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1697
- <https://archive.org/details/SecondNatureScreenSaverSkyRaiders>
