---
id: casio-cam
name: "Casio CAM"
also_known_as: []
kinds: ["camera raw"]
extensions: ["cam"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: "Casio CAM"
  pronom: ["fmt/1772"]
  wikidata: []
  loc: []
  dexvert: ["casioQVCAM"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Casio CAM

The Casio QV-10 was the worlds first consumer LCD digital camera. (source: <http://www.computinghistory.org.uk/det/50788/Casio-QV-10A-LCD-Camera)> (source: <https://en.wikipedia.org/wiki/History_of_the_camera#Digital_SLRs_(DSLRs))> The Casio QV series camera's originally shipped with built in flash memory to store images with a special data cable to transfer to a personal computer while using the QV-Link software. (source: <https://support.casio.com/en/manual/manualfile.php?cid=001015002)> (source: <https://web.archive.org/web/19990427130502/http://www.casio.co.jp/personal/dcamera/qvlink.html)>

## How to recognise it

CAM files have the header hex values "`07204D4D`" (source: <https://git.cgsecurity.org/cgit/testdisk/tree/src/file_cam.c)> (source: <https://github.com/digipres/digipres.github.io/blob/master/_sources/registries/trid/triddefs_xml/bitmap-cam-qv.trid.xml)>. Some files have JFIF encoding while others have something else. More research needed.

JPEG encoded images can simply be extracted by deleting the first 54 bytes of the file and saving with .[JPG](https://fileformats.archiveteam.org/wiki/JPG) extension.

Names other tools give it: `Casio QV digital CAMera bitmap`, `QV-10 Camera :cam:`, `QV-5000sx Camera :cam:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Casio QV CAM | not given | [fmt/1772](https://pronom.nationalarchives.gov.uk/fmt/1772) |

## What opens it

| Program | What it does |
|---|---|
| qvplay (C, source published) | decodes the picture: Unix tool for the QV-10 family; named by PNGCrushCS as "the published reference for this format"; the program's own source was not read |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; the tables come from qvplay's source, the rest from sample files; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [Sample CAM files](https://github.com/thorsted/digicam_corpus/tree/master/Casio)
- [Sample files from UK Webarchive](https://www.webarchive.org.uk/shine/search?query=content_type_ext:%22cam%22&tab=results&action=search&facet.in.content_ffb=%2207204d4d%22)
- [dexvert samples: casioQVCAM](https://sembiance.com/fileFormatSamples/image/casioQVCAM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

QV Series cameras would capture images in a proprietary .CAM format. The CAM format appears to have different encodings, one being a JPEG format.

### Software & Samples

- [Casio QV-Link v2.6 LK-12S Software](https://archive.org/details/casioqvlink2.6lk12s1998)
- [TWAIN Drivers for Windows/Macintosh](https://web.archive.org/web/20011213230332/<http://world.casio.com/euro/qv/downloads/)>
- [CAM2JPG Software (archived)](https://web.archive.org/web/20011215220651/<http://www2r.biglobe.ne.jp/~tascal/download/hpc/cam2jpg_e.htm)>
- [source code for QVPlay software](http://www.asahi-net.or.jp/~xg2k-hys/index-e.html)
- [Software for CASIO QV Series](https://web.archive.org/web/19990203091430/<http://hp.vector.co.jp/authors/VA008636/swindex.html)>
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.nationalarchives.gov.uk/PRONOM/fmt/1772>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Casio_CAM), CC0
- <http://www.asahi-net.or.jp/~xg2k-hys/index-e.html>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CasioQv`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CasioQv)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 89
