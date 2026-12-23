---
id: whypic
name: "WhyPic"
also_known_as: []
kinds: ["raster"]
extensions: ["ypc"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "WhyPic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["whyPic"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions"]
---

# WhyPic

WhyPic is a compressed image file format and associated software, developed by Osamu Yamaji. Most of the information about it is in Japanese.

## How to recognise it

Files begin with ASCII characters "`Yp`".

Names other tools give it: `WhyPic bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder; not independently checked |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- WhyPic
  - [Vector Software Pack for Win Gold](https://archive.org/details/VectorSoftwarePackforWinGold20000Titles) → (Disc 6) → WIN95/ART/GRAPHICS/CONV/WHYPIC11.LZH
  - [WhyPic for OS/2 Warp (archived)](https://web.archive.org/web/20210525133949/<http://nyaos.org/VA009797/warp/whypic.html)> → ypc12os2r2.lzh (apparently an OS/2 port)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- Refer to FORMAT.DOC, in the SOURCE.LZH file included with WhyPic.

### More links

- [2006 archive of the WhyPic website](https://web.archive.org/web/20060517003614/<http://www-lab25.kuee.kyoto-u.ac.jp/member/yamaji/freesoft.html)>

## Samples

- SAMPLE.YPC, included with WhyPic
- [dexvert samples: whyPic](https://sembiance.com/fileFormatSamples/image/whyPic/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WhyPic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WhyPic), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/WhyPic>
- [dexvert: `src/format/image/whyPic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/whyPic.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 471
