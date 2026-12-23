---
id: hru
name: "HRU"
also_known_as: []
kinds: ["raster"]
extensions: ["hru"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "HRU"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hru"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# HRU

HRU is a graphics format of unknown origin.

It is supported by [XnView](https://fileformats.archiveteam.org/wiki/XnView) (at least XnView Classic and NConvert). XnView classifies some or all HRU files as using "[LZW](https://fileformats.archiveteam.org/wiki/LZW)" compression.

## How to recognise it

HRU files produced by XnView always seem to start with the same 28 bytes, beginning with ASCII "`5KP51`".

Names other tools give it: `HRU bitmap`, `HRU :hru:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; a GIF whose signature is replaced by 28 fixed bytes; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (read/write)

## Documentation

- Notes: XnView writes files beginning "5KP51"; no published description

## Samples

- [dexvert samples: hru](https://sembiance.com/fileFormatSamples/image/hru/)

## Original software

None recorded yet.

## Related formats

- Compression: GIF LZW

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HRU), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Hru`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Hru)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 185
- <http://fileformats.archiveteam.org/wiki/HRU> samples/hru
