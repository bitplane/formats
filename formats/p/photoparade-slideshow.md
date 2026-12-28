---
id: photoparade-slideshow
name: "PhotoParade slideshow"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["php", "4pp"]
mime_types: []
platforms: ["Windows"]
developers: ["Callisto"]
first_released: "<=1999"
date_basis: "sourced limit: the oldest slide show on a disc of the program is of 12 April 1999"
registry_ids:
  just_solve: "PhotoParade slideshow"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["adobePhotoParade"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification"]
---

# PhotoParade slideshow

PhotoParade slideshow is an image file format associated with the PhotoParade photo management software by Callisto Corporation. PhotoParade was integrated into some versions of [Adobe PhotoDeluxe](../p/photodeluxe.md).

The original filename extension was .php, but it was later changed to .4pp in deference to [PHP](https://fileformats.archiveteam.org/wiki/PHP).

Some or all PhotoParade slideshow files contain embedded [JPEG](../j/jpeg.md) files.

## How to recognise it

Begins `00 00 00 18`, then the text `XPB!` (TrID, from 26 files).

## Versions and variants

No versions are recorded. Older files end in `.php`, newer ones in `.4pp`.

## What opens it

| Program | What it does |
|---|---|
| XnView | takes out the JPEG pictures |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; seven samples; the photos come out, the theme's compressed listing is not understood; own claims: written files checked with XnView, ffmpeg |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

No description of the format was found.

- [Wikipedia: Callisto Corporation](https://en.wikipedia.org/wiki/Callisto_Corporation)

## Samples

- <http://laci.hostcentric.com/photoparade/>
- [dexvert samples: adobePhotoParade](https://sembiance.com/fileFormatSamples/image/adobePhotoParade/)
- [The CD-ROM of the Wal-Mart edition](https://archive.org/details/s-l400_202512): twelve `.PHP` files in the folder `SAMPLES`, such as `KITTY.PHP`. Only the list of files was read

## Original software

- [PhotoParade, Wal-Mart Portrait Studio edition](https://archive.org/details/s-l400_202512) (2001) for Windows, CD-ROM
- Photo Viewer and Photo E-Mailer for the Macintosh, [announced in June 2001](https://www.mactech.com/2001/06/27/photo-e-mailer-and-photo-viewer-for-the-macintosh/). No copy was found

None of them was opened for this page. Callisto existed from 1997 to 2007.

## Related formats

- [PhotoDeluxe](../p/photodeluxe.md): the Adobe program that included PhotoParade

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the CD-ROM](https://archive.org/details/s-l400_202512)
- [Wikipedia: Callisto Corporation](https://en.wikipedia.org/wiki/Callisto_Corporation)
- [MacTech, June 2001](https://www.mactech.com/2001/06/27/photo-e-mailer-and-photo-viewer-for-the-macintosh/)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PhotoParade_slideshow), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PhotoParade`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PhotoParade)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Photoparade Slideshow)
