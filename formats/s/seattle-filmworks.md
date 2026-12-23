---
id: seattle-filmworks
name: "Seattle FilmWorks"
also_known_as: []
kinds: ["raster"]
extensions: ["sfw", "pwp", "pwm", "alb"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Seattle FilmWorks"
  pronom: ["fmt/1104"]
  wikidata: []
  loc: []
  dexvert: ["seattleFilmWorks"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Seattle FilmWorks

Seattle FilmWorks, later renamed PhotoWorks, was a mail order film processing company. Digitized photographs made by the company used a family of proprietary raster image formats known as SFW and PWP (PhotoWorks PhotoMail). The most common formats are based on [JPEG](../j/jpeg.md), and can be converted to JPEG format without further loss of image quality.

There are at least three different SFW formats, and one PWP format. The are also at least two other related formats that don't directly contain images: .pwm and .alb.

By 2003 PhotoWorks stopped using the SFW format. (source: <https://web.archive.org/web/20030403194535/http://www.photoworks.com/Support/FAQs/Default.aspx?FAQ=POD)>

## How to recognise it

Files begin with an ASCII signature (see the Formats section), but it's not always sufficient to determine the specific format.

The sfwwhichfmt.c utility listed in the Software section below may be helpful.

Names other tools give it: `Seattle FilmWorks`, `Seattle Film Works :sfw:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Seattle FilmWorks SFW Image Format | not given | [fmt/1104](https://pronom.nationalarchives.gov.uk/fmt/1104) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Seattle FilmWorks v2.3 Mac/Windows](https://archive.org/details/photo-works-v-2.3)
- [PhotoWorks Desktop software version 2.41 for Windows 95/98](https://web.archive.org/web/20000511205723/<http://www.photoworks.com/photoworks/software/PhotoworksDesktop.asp?circ=1)>
- [PhotoWorks DarkRoom](https://archive.org/details/photoworks-darkroom)
- [jonesrh .sfw conversion portal](http://jonesrh.info/sfw/index.html) - Has information about conversion software
  - [sfwwhichfmt.c](http://jonesrh.info/sfw/sfwwhichfmt.c) - Utility to display information about SFW/PWP files.
- [File format conversion software for Seattle FilmWorks products](https://web.archive.org/web/20130603014126/<http://www.lipman.org/software/sfw/)> → [sfwjpg-unix.tar](https://web.archive.org/web/20130603014126/<http://www.lipman.org/software/sfw/sfwjpg-unix.tar)> (from archive.org)
  - [SFWJPG](http://www.joenord.com/apps/sfwjpg/) (Windows version of sfwjpg-unix.tar)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [jonesrh .sfw conversion portal](http://jonesrh.info/sfw/index.html)
- [Seattle FilmWorks](https://en.wikipedia.org/wiki/Seattle_FilmWorks)
- [PhotoWorks software FAQ (archived)](https://web.archive.org/web/20000511114258/<http://www.photoworks.com/support/faq/softwarefaq.asp)>

## Samples

- [dexvert samples: seattleFilmWorks](https://sembiance.com/fileFormatSamples/image/seattleFilmWorks/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Formats

| Format | Signature | Notes |
|---|---|---|
| "SFW93A" SFW, .#?? | `SFW93A` | Used briefly, up to sometime in 1994. File extension may be .#??, where ?? is the picture number from the camera roll. |
| "SFW94A" SFW, compressed | `SFW94A` | Based on [JPEG](../j/jpeg.md). The most widely supported format. |
| "SFW94A" SFW, uncompressed | Based on [BMP](../b/bmp.md). |  |
| .pwm | Not an image format. |  |
| PWP | `SFW95B` | Container format for multiple SFW images. |
| "SFW98A" SFW | `SFW98A` | Based on [JPEG](../j/jpeg.md) with [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding). Caution: Some utilities reportedly extract only the thumbnail image. |
| .alb | `SFW_ALB` | Not an image format. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Seattle_FilmWorks>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Seattle_FilmWorks), CC0
- [dexvert: `src/format/image/seattleFilmWorks.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/seattleFilmWorks.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 416
