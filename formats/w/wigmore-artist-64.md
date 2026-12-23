---
id: wigmore-artist-64
name: "Wigmore Artist 64"
also_known_as: ["Artist 64"]
kinds: ["raster"]
extensions: ["wig", "a64"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Wigmore Artist 64"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artist64"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Wigmore Artist 64

Pictures from Wigmore Artist 64, a paint program for the Commodore 64.

## How to recognise it

Files are 10,242 bytes long. No signature is recorded.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the picture; since version 3.2.0 (January 2015) |
| abydos | reads the picture |
| XnView | in its list of formats; how much it reads was not found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wigmore Artist 64](http://csdb.dk/release/?id=17037), from the C-64 Scene Database

## Samples

- [dexvert samples: artist64](https://sembiance.com/fileFormatSamples/image/artist64/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's decoder. The picture uses the C64's multicolour mode: 160 × 200 pixels, with up to four colours in each block of 4 × 8 pixels.

| Place | Length | What it holds |
|---|---|---|
| 0 | 2 | Load address |
| 2 | 8,000 | The pixels |
| 8,194 | 1,000 | Screen memory, with two colours for each block |
| 9,218 | 1,000 | Colour memory |
| 10,241 | 1 | Background colour |

The numbers count from the start of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Wigmore_Artist_64>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Wigmore_Artist_64), CC0
- [dexvert: `src/format/image/artist64.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artist64.js)
- [recoil: `recoil.fu` line 10778](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10778)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 48
- [RECOIL news](https://recoil.sourceforge.net/news.html)
