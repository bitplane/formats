---
id: winfax-fax-image
name: "WinFax Fax Image"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fxr", "fxs", "fxm"]
mime_types: []
platforms: ["Windows"]
developers: ["Delrina"]
first_released: "1990"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "WinFax Fax Image"
  pronom: ["fmt/1995"]
  wikidata: []
  loc: []
  dexvert: ["winFax"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# WinFax Fax Image

Faxes sent or received with WinFax, a fax program for Windows by Delrina, later Symantec.

## How to recognise it

Files start with `0B 23 ?? C0 06`. In files with several pages (`.fxm`) the third byte is `C8`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| WinFax | the original program |
| XnView | in its list of formats; how much it reads was not found |
| PNGCrushCS | reads the page; worked out from three samples; it tries two kinds of fax packing and keeps the one that gives more of the page |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PRONOM: fmt/1995](https://pronom.nationalarchives.gov.uk/fmt/1995)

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

- The date is a limit, the year of the first WinFax.
- PNGCrushCS found nothing in the header that says how a page is packed.

## Sources

- Date: <https://en.wikipedia.org/wiki/WinFax>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinFax_Fax_Image), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WinFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WinFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 472
- [TrID definitions](https://mark0.net/soft-trid-e.html)
