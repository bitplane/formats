---
id: seattle-filmworks
name: "Seattle FilmWorks"
also_known_as: []
kinds: ["raster"]
extensions: ["sfw", "pwp", "pwm", "alb"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Seattle FilmWorks"]
first_released: "~1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Seattle FilmWorks"
  pronom: ["fmt/1104"]
  wikidata: []
  loc: []
  dexvert: ["seattleFilmWorks"]
opened_by: "library"
status: researched
needs: []
---

# Seattle FilmWorks

Seattle FilmWorks, later renamed PhotoWorks, was a mail order film processing company. Digitized photographs made by the company used a family of proprietary raster image formats known as SFW and PWP (PhotoWorks PhotoMail). The most common formats are based on [JPEG](../j/jpeg.md), and can be converted to JPEG format without further loss of image quality.

There are at least three different SFW formats, and one PWP format. The are also at least two other related formats that don't directly contain images: .pwm and .alb.

By 2003 PhotoWorks stopped using the SFW format. (source: <https://web.archive.org/web/20030403194535/http://www.photoworks.com/Support/FAQs/Default.aspx?FAQ=POD>)

## How to recognise it

Files begin with an ASCII signature (see the Formats section), but it's not always sufficient to determine the specific format.

The sfwwhichfmt.c utility listed in the Software section below may be helpful.

Names other tools give it: `Seattle FilmWorks`, `Seattle Film Works :sfw:`.

## Versions and variants

The table under Technical specification lists the kinds. In short: SFW93A up to 1994, then SFW94A, SFW95B for pictures fetched from the Internet, and SFW98A. The company sent out files from 1993 or 1994 to 2001. PRONOM lists SFW as [fmt/1104](https://pronom.nationalarchives.gov.uk/fmt/1104).

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads files that begin `SFW94` only |
| abydosconvert | decodes the picture |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Seattle FilmWorks v2.3 Mac/Windows](https://archive.org/details/photo-works-v-2.3)
- [PhotoWorks Desktop software version 2.41 for Windows 95/98](https://web.archive.org/web/20000511205723/http://www.photoworks.com/photoworks/software/PhotoworksDesktop.asp?circ=1)
- [PhotoWorks DarkRoom](https://archive.org/details/photoworks-darkroom)
- [jonesrh .sfw conversion portal](http://jonesrh.info/sfw/index.html) - Has information about conversion software
  - [sfwwhichfmt.c](http://jonesrh.info/sfw/sfwwhichfmt.c) - Utility to display information about SFW/PWP files.
- [File format conversion software for Seattle FilmWorks products](https://web.archive.org/web/20130603014126/http://www.lipman.org/software/sfw/) → [sfwjpg-unix.tar](https://web.archive.org/web/20130603014126/http://www.lipman.org/software/sfw/sfwjpg-unix.tar) (from archive.org)
  - [SFWJPG](http://www.joenord.com/apps/sfwjpg/) (Windows version of sfwjpg-unix.tar)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [jonesrh .sfw conversion portal](http://jonesrh.info/sfw/index.html)
- [Seattle FilmWorks](https://en.wikipedia.org/wiki/Seattle_FilmWorks)
- [PhotoWorks software FAQ (archived)](https://web.archive.org/web/20000511114258/http://www.photoworks.com/support/faq/softwarefaq.asp)
- [jonesrh.info: .sfw conversion portal](https://jonesrh.info/sfw/index.html), the fullest description of the formats

## Samples

- [dexvert samples: seattleFilmWorks](https://sembiance.com/fileFormatSamples/image/seattleFilmWorks/)

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md) and [BMP](../b/bmp.md): the pictures inside

## Technical specification

An SFW94A file is a JPEG with some of its marker bytes changed and its standard Huffman tables left out. A program can turn it back into an ordinary JPEG by putting them right. ImageMagick does it like this:

1. Look for `FF C8 FF D0`. The JPEG starts there.
2. Change the second byte of each marker: `C8` to `D8`, `D0` to `E0`, `CB` to `DB`, `A0` to `C0`, `A4` to `C4`, `CA` to `DA` and `C9` to `D9`.
3. Write `JFIF`, 0, 1, 0 over the 7 bytes after the length of the first `FF E0` block.
4. Put the standard Huffman tables of the JPEG standard in front of the start of the scan, `FF DA`.
5. After that only the end marker, `FF C9`, has to be changed; the coded data stays as it is.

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
- <https://jonesrh.info/sfw/index.html>
- [ImageMagick: `sfw.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sfw.c)
- <https://en.wikipedia.org/wiki/Seattle_FilmWorks>
