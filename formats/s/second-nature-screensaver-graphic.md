---
id: second-nature-screensaver-graphic
name: "Second Nature Screensaver Graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["snx", "cat"]
mime_types: []
platforms: ["Windows"]
developers: ["Second Nature Software"]
first_released: "<=1993"
date_basis: "sourced limit: the year given for a disk with these files"
registry_ids:
  just_solve: "Second Nature Screensaver Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["snx", "secondNatureSlideShow"]
opened_by: "closed program only"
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
| Second Nature screen saver (Windows, closed) | the original program. According to the magazine APC, its free sampler still ran in 2020 and can make a collection from loose `.snx` files |
| Konvertor (Windows, closed) | reads `.snx` and `.cat`, by [its own list](https://www.logipole.com/formats-g-en.htm) |
| deark and IrfanView | partial: only the files that wrap a JPEG; "others are of an unknown format with no known converter" |
| PNGCrushCS | reads and writes `.cat` slide shows; not `.snx` |
| deark | stored pictures only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description of the layout was found.

- [Dreamscapes, a collection with its manual](https://archive.org/details/secnat-dreamscapes-jacobus) (1994): a collection is all the pictures in one folder, in BMP, JPEG or `.snx`

### More links

- [Software download and reviews](https://download.cnet.com/Second-Nature-Screen-Saver/3000-2257_4-10079348.html)
- [Another download/review site](https://second-nature-screen-saver-update.software.informer.com/4.4/)
- [Forum discussion about accessing/converting these files](https://web.archive.org/web/20151123224348/http://answers.microsoft.com/en-us/windows/forum/windows_10-files/convert-snx-image-files-second-nature/fec32ad8-b354-4044-a3bb-f7ffbea0d012) (archived copy)

## Samples

- [dexvert samples: snx](https://sembiance.com/fileFormatSamples/image/snx/)
- [dexvert samples: secondNatureSlideShow](https://sembiance.com/fileFormatSamples/image/secondNatureSlideShow/)
- [Cosmic Horizons, disk 1](https://archive.org/details/mccall-27) (1993): 22 `.snx` and 2 `.cat` files; [disk 2](https://archive.org/details/snsplash.-dl): 43 `.cat` files
- [Samples for Windows 3.x](https://archive.org/details/Second_Nature_Screen_Saver_samples_for_Windows_3.x) (1994): 88 `.snx` files in four folders
- [Second Nature for Windows and Mac](https://archive.org/details/second-nature-soft-screensavers) (1995): 22 `.snx` and 2 `.cat` files
- [Dragon Tales](https://archive.org/details/dragontales_202601): 105 `.cat` files

Whether all these `.cat` files are slide shows was not checked. Some may be the maker's order catalogues.

## Original software

- [Cosmic Horizons](https://archive.org/details/mccall-27) (1993) and [Event Horizons](https://archive.org/details/second-nature-screen-saver-event-horizons) (1994), floppy disks for Windows 3
- [Dragon Tales](https://archive.org/details/dragontales_202601): the program and more than 100 collections on one CD
- [Sky Raiders](https://archive.org/details/SecondNatureScreenSaverSkyRaiders) (1999)

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

A `.cat` file has a title, a catalogue number, a palette and a list of the slides with their positions and lengths, low byte first. Each slide is a 42-byte record with the size, then a JPEG. This comes only from PNGCrushCS, which worked it out from eleven files. The second kind of `.snx` is not known.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1075](https://github.com/Hawkynt/PNGCrushCS/issues/1075)

## Sources

- Date, samples: [Cosmic Horizons, disk 1](https://archive.org/details/mccall-27), list of its files
- [APC, November 2020](https://archive.org/details/apc-2020_11), letters page
- [Dreamscapes](https://archive.org/details/secnat-dreamscapes-jacobus): manual
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which calls `.cat` "Second Nature thumbnail catalog"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Second_Nature_Screensaver_Graphic), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SecondNatureSlideShow/SecondNatureSlideShowFile.cs)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1697
- <https://archive.org/details/SecondNatureScreenSaverSkyRaiders>
