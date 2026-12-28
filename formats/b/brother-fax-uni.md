---
id: brother-fax-uni
name: "Brother fax UNI"
also_known_as: ["UNI"]
kinds: ["fax or scanned page"]
extensions: ["uni"]
mime_types: []
platforms: ["DOS"]
developers: ["Brother"]
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Brother fax UNI

By its name, fax pages from a fax board or fax machine of Brother. Only a line in XnView's format list and a page of the converter FileStar were found about `.uni` files. In 1990 HiJaak could convert the files of a Brother fax board for PCs; whether they are the same format is not known.

## How to recognise it

Not found. The extension is `.uni`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| [FileStar](https://filestar.com/skills/uni/convert-uni-to-tiff) (Windows, macOS) | converts "Brother Fax" `.uni` files of Brother Industries to TIFF, says its site |
| HiJaak (Inset Systems), 1990 | converts a fax format of Brother; perhaps this one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Which program of Brother writes these files is not known. A later package of the maker:

- [MFL Pro Suite](https://archive.org/details/mfl-pro) (Windows, files of October 2000), software for the MFC machines. Its list shows no `.uni` file. It was not opened for this page.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages; whether it is used here was not found

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a Brother fax entry whose signature `BF` has no source, so it is not used here.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [FileStar: UNI to TIFF](https://filestar.com/skills/uni/convert-uni-to-tiff)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 76
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BrotherFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrotherFax)
- [PC Magazine, August 1990](https://archive.org/details/PC-Mag-1990-08-01), "Fax boards": HiJaak and its fax formats
