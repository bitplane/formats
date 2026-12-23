---
id: htc-splashscreen
name: "HTC splashscreen"
also_known_as: []
kinds: ["raster"]
extensions: ["nb", "img"]
mime_types: []
platforms: ["Android"]
developers: ["HTC"]
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HTC splashscreen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# HTC splashscreen

A HTC splashscreen is an image used on HTC [Android](https://fileformats.archiveteam.org/wiki/Android)-based phones on startup. It is in a raster graphic format known as "NB" (apparently unrelated to the [Mathematica notebook](https://fileformats.archiveteam.org/wiki/Mathematica_notebook) format). While a [BMP-to-NB converter program](http://forum.xda-developers.com/showthread.php?t=405118) exists which saves the image files in a .nb extension, the HTC actually uses them with a .img extension, contained within a [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) file (named `PH39IMG.zip`) along with a `android-info.txt` file giving some metadata.

## How to recognise it

A plain NB picture has no signature. An image that holds it can begin with `HTCIMAGE` or `R000FF` (nbimg).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [nbimg](https://github.com/poliva/nbimg) (C) | converts between NB and BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [How to change your HTC splash screen](http://rootzwiki.com/topic/33269-how-to-s-off-change-your-htc-splash-screen-stock-splash-included-below/)
- [nbimg conversion utility](http://forum.xda-developers.com/showthread.php?t=405118)

## Samples

- [Stock version of HTC splashscreen](http://d-h.st/8Ih) (Dead, no known archive)

## Original software

- [nbimg](https://github.com/poliva/nbimg), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### android-info.txt contents

This is a sample android-info-txt (downloadable [here](http://rootzwiki.com/index.php?app=core&module=attach§ion=attach&attach_id=31394)); apparently you have to duplicate this exactly for the splashscreen to work:

 hbootpreupdate:13
 modelid: PH3910000
 cidnum: CWS__001
 mainver: 3.26.502.56
 hbootpreupdate:12
 DelCache:1

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HTC_splashscreen), CC0
- <https://github.com/poliva/nbimg>
- [nbimg: nbimg.c](https://github.com/poliva/nbimg/blob/master/nbimg.c)
