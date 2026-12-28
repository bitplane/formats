---
id: winfax-fax-image
name: "WinFax Fax Image"
also_known_as: ["FXR", "FXS", "FXM", "FXD"]
kinds: ["fax or scanned page"]
extensions: ["fxr", "fxs", "fxm", "fxd"]
mime_types: []
platforms: ["Windows"]
developers: ["Delrina", "Symantec"]
first_released: "<=1992"
date_basis: "sourced limit: the user's guide of WinFax Lite names .fxs"
registry_ids:
  just_solve: "WinFax Fax Image"
  pronom: ["fmt/1995"]
  wikidata: []
  loc: []
  dexvert: ["winFax"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# WinFax Fax Image

Faxes sent or received with WinFax, a fax program for Windows by Delrina, later Symantec.

## How to recognise it

Files start with `0B 23 ?? C0 06`. In files with several pages (`.fxm`) the third byte is `C8`.

## Versions and variants

The files of WinFax, as its guides name them:

| Ending | What it holds | Named in |
|---|---|---|
| `.fxr` | a fax that came in | the guide of 1994 |
| `.fxd` | a fax that was sent | the guide of 1994 |
| `.fxm` | a fax with several pages, made for sending on by mail | the guide of 1994 |
| `.fxs` | a picture to fax, the "WinFax native" format | the guide of WinFax Lite, 1992 |
| `.cvp` | a [cover page](../w/winfax-cover-page.md) | the guide of version 3.0 |
| `.cvr` | the text filled into a cover page | the guide of version 3.0 |
| `.cvl` | a library of cover pages | the guide of version 3.0 |

## What opens it

| Program | What it does |
|---|---|
| WinFax | the original program |
| TextBridge Pro 98 (closed, 1997) | reads the text of `.fxs`, `.fxr`, `.fxd` and `.fxm` faxes, by its manual |
| XnView | in its list of formats; how much it reads was not found |
| PNGCrushCS | reads the page; worked out from three samples; it tries two kinds of fax packing and keeps the one that gives more of the page |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PRONOM: fmt/1995](https://pronom.nationalarchives.gov.uk/fmt/1995)
- [WinFax PRO 10 user's guide](https://archive.org/details/manualzilla-id-7254620), full text
- [WinFax PRO 3.0 user's guide](https://archive.org/details/winfaxproversion0000unse), [4.0](https://archive.org/details/delrinawinfaxpro00delr) and [8.0](https://archive.org/details/winfaxprousersgu0000unse), on loan
- [WinFax Lite user's guide](https://archive.org/details/winfaxlite0000vari) (1992), on loan
- [Delrina Communications Suite 2.1](https://archive.org/details/delrinacommunica00delr) (1994), on loan; it lists the files of WinFax by ending

None of the guides gives the layout.

### More links

- [WinFax](https://en.wikipedia.org/wiki/WinFax)

## Samples

- [Magazyn Enter - CDROM 06.1999](https://archive.org/details/enter_06_1999_1) → DEMA/Wfxtrial/data1.cab → Data/0165001.FXR
- [500 MB Nyheder Direkte fra Internet CD 3](https://archive.org/details/500-mb-nyheder-direkte-fra-internet-cd-3) → START/ZIPPED/DOS/BBS/CSSMM1.ZIP → ABSFORM.FXS
- [dexvert samples: winFax](https://sembiance.com/fileFormatSamples/image/winFax/): `.FXR`, `.FXS` and `.FXM`, among them the welcome fax
- [WinFax PRO 10.0](https://archive.org/details/win-fax-pro) → [`WinFax/WELCOME.FXM`](https://archive.org/download/win-fax-pro/WinFax_PRO.iso/WinFax%2FWELCOME.FXM), 283,197 bytes

## Original software

- [WinFax PRO Test Drive](https://archive.org/details/FAXDEMO) (1991), Windows 3, a demo
- [WinFax Lite](https://archive.org/details/winfaxlite) (1992)
- [WinFax PRO 3.0](https://archive.org/details/win-fax-pro-3.0) (files of 1992), three floppy disks
- [WinFax PRO 4.0](https://archive.org/details/delrina_winfaxprov40) (1994), five floppy disks
- [WinFax PRO 7.0](https://archive.org/details/delrina-winfax-pro-7.0) (1995), CD
- [WinFax PRO 8.0](https://archive.org/details/symantec-winfax-pro-8.0) (1997), by Symantec
- [WinFax PRO 10.0](https://archive.org/details/win-fax-pro) and [10.02](https://archive.org/details/symantec-winfax-pro-10.02), the last version, for Windows 95 to XP

None of them was opened for this page.

## Related formats

- [WinFax Cover Page](../w/winfax-cover-page.md)

## Technical specification

Not written yet.

## Open questions and notes

- The first WinFax is of 1990. No source says that it had these files already.
- PNGCrushCS found nothing in the header that says how a page is packed.

## Sources

- Date: [WinFax Lite user's guide](https://archive.org/details/winfaxlite0000vari) (1992), page 1-7; the first WinFax: <https://en.wikipedia.org/wiki/WinFax>
- Endings: [Delrina Communications Suite 2.1](https://archive.org/details/delrinacommunica00delr) and [WinFax PRO 3.0 user's guide](https://archive.org/details/winfaxproversion0000unse), read through full-text search
- [WinFax PRO 10 user's guide](https://archive.org/details/manualzilla-id-7254620)
- [TextBridge Pro 98 user's guide](https://archive.org/details/textbridgepro98u00peab), read through full-text search
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinFax_Fax_Image), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WinFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WinFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 472
- [TrID definitions](https://mark0.net/soft-trid-e.html)
