---
id: casio-cam
name: "Casio CAM"
also_known_as: ["Casio QV CAM"]
kinds: ["camera raw"]
extensions: ["cam"]
mime_types: []
platforms: []
developers: ["Casio"]
first_released: "~1995"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: "Casio CAM"
  pronom: ["fmt/1772"]
  wikidata: []
  loc: []
  dexvert: ["casioQVCAM"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Casio CAM

Pictures from the digital cameras of Casio's QV series, starting with the QV-10. The program QV-Link copied them from the camera to a computer, and could send them back.

## How to recognise it

The file starts `07 20 4D 4D`. The extension is `.cam`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First kind (QV-10) | not found | A JPEG picture without its headers and tables of codes | [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CasioQv/CasioQvFile.cs) |
| Later kind (such as QV-5000) | not found | A complete JPEG file inside | as above |

## What opens it

| Program | What it does |
|---|---|
| qvplay (C, source published) | decodes the picture: Unix tool for the QV-10 family; named by PNGCrushCS as "the published reference for this format"; the program's own source was not read |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: published spec; the tables come from qvplay's source, the rest from sample files; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: published spec.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Information about CASIO QV-10](http://www.asahi-net.or.jp/~xg2k-hys/index-e.html) by Ken-ichi Hayashi: the program `qvplay` with its source, and links to a description of the format
- [PRONOM: fmt/1772](https://pronom.nationalarchives.gov.uk/fmt/1772)

### More links

- [TestDisk: `file_cam.c`](https://git.cgsecurity.org/cgit/testdisk/tree/src/file_cam.c) (the site refuses automated readers; not checked)

## Samples

- [Sample CAM files](https://github.com/thorsted/digicam_corpus/tree/5a2e75001373095357bad33c5eac1086d0880d51/Casio)
- [Sample files from UK Webarchive](https://www.webarchive.org.uk/shine/search?query=content_type_ext:%22cam%22&tab=results&action=search&facet.in.content_ffb=%2207204d4d%22)
- [dexvert samples: casioQVCAM](https://sembiance.com/fileFormatSamples/image/casioQVCAM/)

## Original software

- [Casio QV-Link v2.6 LK-12S](https://archive.org/details/casioqvlink2.6lk12s1998)
- QV-Link saves the pictures as TIFF, JPEG, BMP or PICT, by PRONOM's account

## Related formats

- [JPEG](../j/jpeg.md): what is inside
- [Casio BAY raw](../c/casio-bay-raw.md): unprocessed pictures of later cameras

## Technical specification

From PNGCrushCS, which follows `qvplay`. After the signature comes the number of parts (2 bytes, big-endian), then 16 bytes for each part with its number (2) and its length (4); the rest is not used. The parts follow one after the other. Part 12 is a complete JPEG file. Part 3 is the picture of a QV-10: its number and three lengths (2 bytes each), two tables of 64 values (1 byte each), then the brightness, the blue and the red part. To get a JPEG file, a reader has to add the headers and the usual tables of codes. The stored picture has 480 × 240 pixels that are not square; it is meant to be shown at 320 × 240.

## Open questions and notes

None recorded yet.

## Sources

- Date: [fmt/1772](https://pronom.nationalarchives.gov.uk/fmt/1772.xml); Casio's QV-10, the first camera of the series
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Casio_CAM), CC0
- <http://www.asahi-net.or.jp/~xg2k-hys/index-e.html>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CasioQv`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CasioQv)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 89
- [PNGCrushCS: CasioQv](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CasioQv/CasioQvFile.cs)
