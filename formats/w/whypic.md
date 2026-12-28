---
id: whypic
name: "WhyPic"
also_known_as: ["YPC"]
kinds: ["raster"]
extensions: ["ypc"]
mime_types: []
platforms: ["Windows", "DOS", "OS/2"]
developers: ["Osamu Yamaji"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: "WhyPic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["whyPic"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# WhyPic

Packed pictures by a program of the same name by Osamu Yamaji of Kyoto University. Program and documentation are in Japanese.

## How to recognise it

Files begin with ASCII characters "`Yp`".

Names other tools give it: `WhyPic bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | First version | [WhyPic website (archived)](https://web.archive.org/web/20051120055113/http://www-lab25.kuee.kyoto-u.ac.jp/member/yamaji/freesoft.html) |
| 1.1 | not found | The file format changed; 16-colour pictures unpack twice as fast | as above |
| 1.2 | not found | 256-colour pictures | as above |

## What opens it

| Program | What it does |
|---|---|
| WhyPic (Windows, DOS) | the original program; turns the files into [BMP](../b/bmp.md) and back |
| XnView, Konvertor | named by the wiki; how much they read was not found |
| PNGCrushCS | has a decoder; does not say where the layout comes from, and nobody else has checked it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Refer to FORMAT.DOC, in the SOURCE.LZH file included with WhyPic.

### More links

- [2006 archive of the WhyPic website](https://web.archive.org/web/20060517003614/http://www-lab25.kuee.kyoto-u.ac.jp/member/yamaji/freesoft.html)

## Samples

- SAMPLE.YPC, included with WhyPic
- [dexvert samples: whyPic](https://sembiance.com/fileFormatSamples/image/whyPic/)

## Original software

WhyPic for Windows and DOS. The author's page, kept by the [Wayback Machine](https://web.archive.org/web/20051120055113/http://www-lab25.kuee.kyoto-u.ac.jp/member/yamaji/freesoft.html), describes it. No copy of the program was found.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The author's own description, FORMAT.DOC, is inside the archives linked above, which were not opened. A summary can still be written.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- <http://fileformats.archiveteam.org/wiki/WhyPic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WhyPic), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WhyPic>
- [dexvert: `src/format/image/whyPic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/whyPic.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 471
- [WhyPic website (archived)](https://web.archive.org/web/20051120055113/http://www-lab25.kuee.kyoto-u.ac.jp/member/yamaji/freesoft.html), in Japanese; the original is gone
