---
id: the-newsroom
name: "The Newsroom"
also_known_as: []
kinds: ["raster"]
extensions: ["nsr", "ph", "bn"]
mime_types: []
platforms: ["Apple II", "Commodore 64"]
developers: ["Springboard"]
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "The Newsroom"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: researched
needs: ["date", "samples"]
---

# The Newsroom

Black and white pictures from The Newsroom, a program by Springboard for making newsletters.

## How to recognise it

Sources disagree. The ArchiveTeam wiki says that the text `NEWSROOM` is at 23. PNGCrushCS expects `00 A0` at the start and `00 FF` at 8.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.nsr` | a panel |
| `.ph` | a photo |
| `.bn` | a banner |

From PNGCrushCS. On the C64 the kind stands at the start of the name instead: `PH.` or `BN.`, says GoDot's page. A banner has 232 × 80 pixels.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its layout comes from XnView's reader |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

- [newcon.doc](ftp://ftp.uni-potsdam.de/pub/systems/atari/8bit/Cislib_b/newcon.doc) (Unconfirmed. This does not appear to be the same as the format described above.)
- [GoDot: Newsroom loader](https://www.godot64.de/german/l_newsroom.htm): the header of photos and banners on the C64 (in German)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From GoDot's description of the C64 files:

| Offset | Content |
|---|---|
| 0 | load address, `$A000` |
| 2 | length of the pixels in bytes, without the header, 2 bytes |
| 4 | top |
| 5 | bottom, at most 167 |
| 6 | left, at least 8 |
| 7 | right, at most 239 |
| 8 | number of clips |
| 9 | only if there are clips: 12 bytes for each and 15 more |
| next | `FF` |
| next | pixels, row by row, one bit each |

The pixels aren't packed, and their number follows from the four edges.

PNGCrushCS, whose layout was worked out from XnView's reader, has a fixed header of 10 bytes, which fits a file without clips. It takes the difference between the bytes at 4 and 5 as the height, and that between 6 and 7, plus one, as the width. Both are rounded up to a multiple of 8. A set bit is white.

## Open questions and notes

- The wiki calls it an Atari format. PNGCrushCS says that the program was for the Apple II and the Commodore 64.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Newsroom), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NewsRoom`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NewsRoom)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 296
- [GoDot: Newsroom loader](https://www.godot64.de/german/l_newsroom.htm)
