---
id: winfax-fax-image
name: "WinFax Fax Image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fxr", "fxs", "fxm"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: "WinFax Fax Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["winFax"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# WinFax Fax Image

WinFax Fax Image is a fax image format associated with the WinFax (including WinFax PRO) line of fax software for Windows. WinFax was developed by Delrina, later Symantec.

## How to recognise it

More research may be needed, but files are observed to start with bytes `0b 23 ?? c0 06`.

Names other tools give it: `WinFax Pro multipage document`, `WinFax Sent / Received document`, `WinFAX :fxs:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: Group 3 or 4 is guessed by trying both; written from three samples; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [WinFax](https://en.wikipedia.org/wiki/WinFax)

## Samples

- [Magazyn Enter - CDROM 06.1999](https://archive.org/details/enter_06_1999_1) → DEMA/Wfxtrial/data1.cab → Data/0165001.FXR
- [500 MB Nyheder Direkte fra Internet CD 3](https://archive.org/details/500-mb-nyheder-direkte-fra-internet-cd-3) → START/ZIPPED/DOS/BBS/CSSMM1.ZIP → ABSFORM.FXS
- [dexvert samples: winFax](https://sembiance.com/fileFormatSamples/image/winFax/)

## Original software

None recorded yet.

## Related formats

- [WinFax Cover Page](../w/winfax-cover-page.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/WinFax>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinFax_Fax_Image), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WinFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WinFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 472
