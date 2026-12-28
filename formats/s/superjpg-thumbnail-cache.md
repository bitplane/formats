---
id: superjpg-thumbnail-cache
name: "SuperJPG thumbnail cache"
also_known_as: []
kinds: ["raster"]
extensions: ["tnc"]
mime_types: []
platforms: ["Windows"]
developers: ["Midnight Blue Software"]
first_released: "<=1996"
date_basis: "sourced limit: version 1.11 of the program"
registry_ids:
  just_solve: "SuperJPG thumbnail cache"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# SuperJPG thumbnail cache

SuperJPG thumbnail cache is a thumbnail cache file created by SuperJPG, a proprietary image viewer and file manager. The file is normally named superjpg.tnc. SuperJPG was developed by Midnight Blue Software, which went out of business around 2004.

A superjpg.tnc file apparently contains embedded thumbnails in [JPEG](../j/jpeg.md)/[JFIF](../j/jfif.md) format.

## How to recognise it

Some or all files begin with `cf 07`.

## Versions and variants

None recorded.

## What opens it

No open reader for the full picture was found.

## Documentation

### More links

- [2004 archive of SuperJPG website](https://web.archive.org/web/20040614114038/http://www.midnightblue.com/superjpg/index.htm)

## Samples

- A web search for ["superjpg.tnc"](https://www.google.com/search?q=%22superjpg.tnc%22) should turn up some files.
- [dexvert samples: superJPGThumbnailCache](https://sembiance.com/fileFormatSamples/archive/superJPGThumbnailCache/)

## Original software

- SuperJPG for Windows, shareware: a 1997 copy is [on archive.org](https://archive.org/details/MB_SuperJPG)
- [SuperJPG 1.11](https://archive.org/details/MB_SuperJPG-1) (1996) and [SuperJPG 2.2](https://archive.org/details/MB_SuperJPG-2) (1997)

None of them was opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the small pictures inside

## Technical specification

Not written yet.

## Open questions and notes

- TrID expects `07 00 00 00 00` from the second byte on.

## Sources

- Date: [SuperJPG 1.11](https://archive.org/details/MB_SuperJPG-1), a copy of 1 June 1996. It was not checked if this version already makes the file
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SuperJPG_thumbnail_cache), CC0
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
