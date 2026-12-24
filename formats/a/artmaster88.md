---
id: artmaster88
name: "ArtMaster88"
also_known_as: ["SS_SIF", "ARTV"]
kinds: ["raster"]
extensions: ["img", "arv"]
mime_types: []
platforms: ["NEC PC-88", "NEC PC-98"]
developers: []
first_released: "?1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ArtMaster88"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artMaster88"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ArtMaster88

ArtMaster88 is a graphics program for the NEC-88 computer system. Pictures of the same layout from the PC-98 have the extension `.arv`; RECOIL calls them ARTV.

## How to recognise it

The file starts with the text `SS_SIF    0.0`. The extension is `.img`; RECOIL also accepts `.arv`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 200 lines | not found | 640 × 200 pixels, as on the PC-88; 8 colours | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| 400 lines | not found | 640 × 400 pixels, as on the PC-98; 8 or 16 colours, with a palette | as above |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture |
| RECOIL | decodes the picture: header SS_SIF 0.0, packed colour planes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeArtMaster88`

### More links

- [Info and code to convert](http://nanyanen.jp/library/readart.html)

## Samples

- [dexvert samples: artMaster88](https://sembiance.com/fileFormatSamples/image/artMaster88/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Numbers are little-endian. Letters at bytes 16 to 18 say which parts are there: `I` at 16 and `B` at 18 for two extra blocks that RECOIL skips, and `R` at 17 for a palette. The letters `BRG` at byte 19 give the order of the colour planes: blue, red, green. The width is at byte 24 and the height at 26, 2 bytes each. The parts start at byte 40, in the order `I`, palette, `B`, picture. Each part but the picture starts with its length (2 bytes, which count themselves). RECOIL accepts only a width of 640.

The palette has 8 or 16 entries of 6 bytes: red, green and blue, each a value of 0 to 15 followed by a 0. Its length, 50 or 98, tells how many there are. With 8 colours there are three planes, with 16 four. The first plane is the lowest bit of the colour number.

The planes follow, one after the other, each with 80 bytes per row and the left pixel in the highest bit. They are packed in one stream of runs. A byte stands for itself. If the same byte comes twice in a row, the byte after the second one is the count of the whole run, 0 meaning 256; so 2 means just the two. After a count the search for pairs starts afresh.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ArtMaster88), CC0
- [dexvert: `src/format/image/artMaster88.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artMaster88.js)
- [recoil: `recoil.fu` line 9358](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9358)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeArtMaster88`
- [TrID definitions](https://mark0.net/soft-trid-e.html): `ArtMaster88 bitmap`
