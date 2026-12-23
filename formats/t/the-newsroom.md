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

From PNGCrushCS.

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

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

This layout comes only from PNGCrushCS, which worked it out from XnView's reader. The header has 10 bytes. The difference between the bytes at 4 and 5 is the height. The difference between those at 6 and 7, plus one, is the width. Both are rounded up to a multiple of 8. The pixels follow, one bit each. A set bit is white.

## Open questions and notes

- The wiki calls it an Atari format. PNGCrushCS says that the program was for the Apple II and the Commodore 64.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Newsroom), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NewsRoom`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NewsRoom)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 296
