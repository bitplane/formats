---
id: corel-wavelet
name: "Corel Wavelet"
also_known_as: []
kinds: ["raster"]
extensions: ["wi", "wvl"]
mime_types: []
platforms: []
developers: ["Corel"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1989"
registry_ids:
  just_solve: "Corel Wavelet"
  pronom: ["x-fmt/202"]
  wikidata: ["Q51917410"]
  loc: []
  dexvert: ["corelWavelet"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Corel Wavelet

A Corel Wavelet Compressed Bitmap is a raster image format. Format was available in the Corel Graphic Suites for importing from Clip art collections and exporting from Corel Draw, Photo-Paint, Photo-House, etc. Early versions use the .WVL extension.

## How to recognise it

- WI file headers begin with "`57 49 04`" "WI "
- WVL file headers begin with "`43 4F 52 57 41 56`" "CORWAV"

Names other tools give it: `Corel Wavelet Compressed bitmap`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Corel Wavelet Compressed Bitmap | not given | [x-fmt/202](https://pronom.nationalarchives.gov.uk/x-fmt/202) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| wi2ppm (run by dexvert, wine) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Notes: none found; PRONOM x-fmt/202, magic "CORWAV" or "WI "

### More links

- [CorelDraw Help WI documentation](http://product.corel.com/help/CorelDRAW/540223850/Main/EN/Documentation/wwhelp/wwhimpl/common/html/wwhelp.htm#href=CorelDRAW-Wavelet-Compressed-Bitmap-WI.html#3804722&single=true)
- [Problems opening .WI file in X3 and newer](https://community.coreldraw.com/talk/coreldraw_x3_and_older/f/coreldraw-graphics-suite-x3/5354/problems-opening-wi-file-extension)

## Samples

- [Sample WI file](https://archive.org/download/cg1000000disk01/CG1000000Disk01.iso/Photos%2FAfrica%2F16000.wi)
- [dexvert samples: corelWavelet](https://sembiance.com/fileFormatSamples/image/corelWavelet/)

## Original software

- CorelDRAW and Photo-Paint; Windows; full program, sold
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it
- Remark: current help pages document import and export

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

WI is the filename extension for Wavelet Compressed Bitmap files. The WI file format is bitmap based and is used for storing bitmap information at high compression levels.

- Color modes supported when opening, Grayscale (8-bit) and RGB (24-bit).
- Color modes supported when saving, Grayscale (8-bit) and 16-million Colors (24-bit).
- Maximum image size, 2048 pixels.
- Compression, Wavelet compression.
- The WI file format supports a minimum image size of 16 pixels.
- When you save to the WI file format, the Wavelet Export dialog box lets you change the quality of the file.

## Open questions and notes

- Corel states its own support is 32-bit only. A forum post says South African licence barcodes carry the same codec
- a search for a decoder there found none
- the archive.org hits checked were for Photo-Paint
- whether any version writes this file was not established
- Other work: PNGCrushCS open issue #566 (Lightning Strike (.cod), Corel Wavelet (.wi), Elecard Wavelet (.wlt), J Wavelet (.wic), Wa)

## Sources

- Date: <https://en.wikipedia.org/wiki/CorelDRAW>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Wavelet), CC0
- [dexvert: `src/format/image/corelWavelet.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelWavelet.js)
- <https://pronom.nationalarchives.gov.uk/x-fmt/202> data/p3/obtain/hits.json
- <https://product.corel.com/help/CorelDRAW/540229932/Main/EN/Documentation/CorelDRAW-Wavelet-Compressed-Bitmap-WI.html>
