---
id: atari-st-grafik
name: "Atari ST Grafik"
also_known_as: ["PCP"]
kinds: ["raster"]
extensions: ["pcp"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: perhaps 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["atariGrafik"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "original software", "reverse engineering"]
---

# Atari ST Grafik

A picture for the Atari ST that XnView lists as Atari grafik. Which program made it was not found.

## How to recognise it

Not found. The extension is `.pcp`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView (closed) | named in its format list, depth unknown; dexvert uses it to convert these files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: atariGrafik](https://sembiance.com/fileFormatSamples/image/atariGrafik/)

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a reader that accepts only files of exactly 32,034 bytes, without a source for that layout. There are samples of other sizes, which suggests that the pictures are packed.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 50
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AtariGrafik`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AtariGrafik)
