---
id: ge-scanner-image
name: "GE scanner image (IMGF)"
also_known_as: ["Male MRI", "Male Normal CT", "Visible Human Project CT and MRI images", "Visible Man"]
kinds: ["scientific or geospatial"]
extensions: ["pd", "t1", "t2", "fre"]
mime_types: []
platforms: []
developers: ["US National Library of Medicine", "General Electric"]
first_released: "1994"
date_basis: "sourced; release of the pictures"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: []
---

# GE scanner image (IMGF)

The picture files of CT and MRI scanners by General Electric, one slice of the body in each. The best-known examples are the scans of a man's body from the Visible Human Project of the US National Library of Medicine. XnView lists the format under the titles "Male MRI" and "Male Normal CT".

## How to recognise it

The files begin with `IMGF`, according to the text copies of their headers. The extensions tell the kind of scan:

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

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. Since the pixels are not packed, any program that reads raw pictures should be able to use the numbers below.

## Documentation

- [Notes on the CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/README)
- [Notes on the MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/README)
- [Visible Human Project](https://www.nlm.nih.gov/research/visible/visible_human.html)

## Samples

- [CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/index.html), with [their headers as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCTHeaders/index.html)
- [MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/index.html), with [their headers as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mriHeaders/index.html)

The Library has terms of use for the pictures. It also offers them as PNG, and recommends those.

## Original software

None recorded yet.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md): what is left after the header

## Technical specification

| | CT | MRI |
|---|---|---|
| Header | 3,416 bytes | 7,900 bytes |
| Size | 512×512 | 256×256 |
| Pixels | 16 bits, of which 12 are used | the same |

The header gives, in this order: `IMGF`, its own length, width, height, bits per pixel, kind of packing. Data about the patient, the scan and the scanner follow.

## Open questions and notes

- The text copies of the headers call the picture "line length map packed", but also gives length 0 for the tables that packing would need. The files were not opened to check this.

## Sources

- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 265
- <https://www.nlm.nih.gov/research/visible/getting_data.html>
- Date: [Visible Human Project](https://www.nlm.nih.gov/research/visible/visible_human.html)
- [Notes on the CT files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCT/README)
- [Notes on the MRI files](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/mri/README)
- [Header of one CT file as text](https://data.lhncbc.nlm.nih.gov/public/Visible-Human/Male-Images/radiological/normalCTHeaders/c_vm1013.fre.txt)
