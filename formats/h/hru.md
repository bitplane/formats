---
id: hru
name: "HRU"
also_known_as: []
kinds: ["raster"]
extensions: ["hru"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: perhaps 1990"
registry_ids:
  just_solve: "HRU"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hru"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "specification"]
---

# HRU

HRU is a graphics format of unknown origin.

It is supported by [XnView](https://fileformats.archiveteam.org/wiki/XnView) (at least XnView Classic and NConvert). XnView classifies some or all HRU files as using "[LZW](https://fileformats.archiveteam.org/wiki/LZW)" compression.

## How to recognise it

HRU files produced by XnView always seem to start with the same 28 bytes, beginning with ASCII "`5KP51`".

Names other tools give it: `HRU bitmap`, `HRU :hru:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | reads and writes, according to the ArchiveTeam wiki |
| PNGCrushCS (C#) | reads and writes; gives no source for its layout, but says that its files were checked with XnView |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hru](https://sembiance.com/fileFormatSamples/image/hru/)

## Original software

- [XnView](https://www.xnview.com/); writes the format

## Related formats

- Compression: GIF LZW

## Technical specification

Only from PNGCrushCS, with no other source to check it: a GIF picture whose first bytes are replaced by 28 fixed bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HRU), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Hru`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Hru)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 185
- <http://fileformats.archiveteam.org/wiki/HRU> samples/hru
