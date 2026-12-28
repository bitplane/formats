---
id: ge-scanner-image
name: "GE scanner image (IMGF)"
also_known_as: ["GE Genesis", "Signa 5.x", "Male MRI", "Male Normal CT", "Visible Human Project CT and MRI images", "Visible Man"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["MR", "CT", "pd", "t1", "t2", "fre"]
mime_types: []
platforms: ["SunOS"]
developers: ["General Electric"]
first_released: "<=1994"
date_basis: "sourced limit: the release of the oldest known files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "original software"]
---

# GE scanner image (IMGF)

The picture files of General Electric's Genesis scanners, one slice of the body in each. Genesis is the common name of the Sun-based computers in the CT scanners HighSpeed Advantage and HighLite Advantage and in the magnetic resonance scanner Signa 5.x. The best-known examples are the scans of a man's body from the Visible Human Project of the US National Library of Medicine. XnView lists the format under the titles "Male MRI" and "Male Normal CT".

## How to recognise it

The files begin with `IMGF`. The scanner's own tool `ximg` names them after exam, series and image, with the ending `.MR` or `.CT`. In the Visible Human Project the endings tell the kind of scan:

| Extension | Kind |
|---|---|
| `.fre` | CT scan before the body was frozen |
| `.t1`, `.t2`, `.pd` | three kinds of MRI scan: T1, T2 and proton density |

On the Library's server the files are packed with Unix `compress` and have `.Z` added.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| CT | 1994 | From a GE "Zeus" scanner. Header of 3,416 bytes | [NLM notes](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/README) |
| MRI | 1994 | From a GE Signa 5.2. Header of 7,900 bytes | [NLM notes](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/README) |
| magnetic tape (DAT) | | The headers for exam, series and image come first, in a record of 3,180 bytes; the part from `IMGF` on is in the next one | [medical image FAQ](http://www.dclunie.com/medical-image-faq/html/part4.html) |

## What opens it

| Program | What it does |
|---|---|
| ITK | library; its reader is named `GE5ImageIO` |
| dicom3tools | turns the pixels into PGM files and the header into DICOM; public source |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. The files of the Visible Human Project aren't packed, so any program that reads raw pictures should be able to use the numbers below.

## Documentation

- [Medical image format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html): the header, the MR fields, the packing and the form on tape.
- [Medical image format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html): the CT fields.
- [itkGE5ImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGE5ImageIO.cxx) and [Ge5xHdr.h](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/Ge5xHdr.h): ITK's reader and its list of fields. The repository has files for Claude and other agents (`CLAUDE.md`, `AGENTS.md`).
- [gentopgm.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/appsrc/simple/genesis/gentopgm.cc): the reader for the pixels in dicom3tools, with all four kinds of packing.
- [Notes on the CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/README)
- [Notes on the MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/README)
- [Visible Human Project](https://www.nlm.nih.gov/research/visible/visible_human.html)

## Samples

- [CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/index.html), with [their headers as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCTHeaders/index.html)
- [MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/index.html), with [their headers as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mriHeaders/index.html)

The Library has terms of use for the pictures. It also offers them as PNG, and recommends those.

## Original software

Not found. The files were written by the scanners themselves. The titles of archive.org were searched for "Signa" and "GE".

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): what is left after the header
- [GE CT 9800 image](../g/ge-ct-9800.md) and [GE Signa MR image](../g/ge-signa-mr.md), the formats of the older scanners with Data General computers

## Technical specification

All numbers have the high byte first. The file starts with a control header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IMGF` |
| 4 | 4 | Offset of the pixels |
| 8 | 4 | Width |
| 12 | 4 | Height |
| 16 | 4 | Bits per pixel |
| 20 | 4 | Packing: 0 or 1 none, 2 packed, 3 compressed, 4 both |
| 24, 28 | 4 each | Width and level of the grey window to show |
| 32 | 4 | Grey value of the background |
| 52 | 2 | Version |
| 54 | 2 | Checksum of the pixels |
| 64, 68 | 4 each | Offset and length of the row table |
| 72, 76 | 4 each | Offset and length of the compression header |
| 80, 84 | 4 each | Offset and length of the histogram |
| 124, 128 | 4 each | Offset and length of the suite header |
| 132, 136 | 4 each | Offset and length of the exam header |
| 140, 144 | 4 each | Offset and length of the series header |
| 148, 152 | 4 each | Offset and length of the image header |

Between them are further pairs for texts, drawings and data base parts. The number at offset 112 is to be added to the stored pixels.

**Headers for the patient and the scan.** Their usual lengths are 114 bytes (suite), 1,024 (exam), 1,020 (series), and 1,022 for an MR or 1,020 for a CT image header. Some fields, by their offset in the header:

| Header | Offset | Meaning |
|---|---|---|
| Exam | 8 | Exam number, 2 bytes |
| Exam | 84, 97 | Patient number (13 characters) and name (25) |
| Exam | 305 | `MR` or `CT` |
| Series | 10 | Series number, 2 bytes |
| Image | 12 | Image number, 2 bytes |
| Image | 26 | Thickness of the slice, float |
| Image | 34, 38 | Field of view, floats |
| Image | 50, 54 | Size of a pixel, floats |
| Image | 126 | Location, float |
| Image | 154, 166, 178 | Corners of the picture: top left, top right and bottom right, three floats each |
| Image, MR | 194, 198, 202 | TR, TI and TE in microseconds |

ITK also knows files of header version 2, where these headers have fixed places and some fields are shifted by a few bytes.

**Packed (2 and 4).** Only a part of each row is stored. The row table has two 16-bit numbers per row: the pixels left out at the left, and the pixels stored. All pixels outside are 0.

**Compressed (3 and 4).** Each stored pixel is one of these:

| First byte | Bytes | Meaning |
|---|---|---|
| highest bit 0 | 1 | the low 7 bits are a signed difference (−64 to 63) |
| highest bits 10 | 2 | 14 bits, high part first, are a signed difference |
| highest bits 11 | 3 | the rest of the byte isn't used; the next two bytes are the full value, high byte first |

A difference is added to the pixel stored before. This starts as 0 for the whole picture and is carried over from row to row.

Without compression a pixel is a 16-bit number. Rows run from top to bottom.

**On tape.** The first record has 3,180 bytes: suite, exam, series and image header one after the other. The second starts with `IMGF`, and offsets count from there. The pairs for the four headers are wrong in these files, and the offset of the pixels is 4 too small.

**Files of the Visible Human Project:**

| | CT | MRI |
|---|---|---|
| Header | 3,416 bytes | 7,900 bytes |
| Size | 512×512 | 256×256 |
| Pixels | 16 bits, of which 12 are used | the same |

## Open questions and notes

- The text copies of the Visible Human headers call the picture "line length map packed", but also give length 0 for the tables that packing would need. The files were not opened to check this.

## Sources

- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 265
- <https://www.nlm.nih.gov/research/visible/getting_data.html>
- Date: [Visible Human Project](https://www.nlm.nih.gov/research/visible/visible_human.html)
- [Notes on the CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/README)
- [Notes on the MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/README)
- [Header of one CT file as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCTHeaders/c_vm1013.fre.txt)
- [Medical image format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
- [Medical image format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [ITK reader](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGE5ImageIO.cxx)
- [gentopgm.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/appsrc/simple/genesis/gentopgm.cc)
