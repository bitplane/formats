---
id: smartfax
name: "SmartFax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["001"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# SmartFax

A fax page in black and white. The name is in XnView's format list. Which SmartFax program made it was not found.

## How to recognise it

Files start with `FAX1D`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its layout comes from XnView's converter |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [NConvert's page](https://www.xnview.com/en/nconvert/) only gives the name.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- Compression: CCITT Group 3

## Technical specification

This layout comes only from PNGCrushCS, which worked it out from XnView's converter. Low byte first. The header has 16 bytes. The width in bytes is at 5. The byte at 9 is 0 for 100 dots per inch from top to bottom, and anything else for 200. The page follows with CCITT Group 3 one-dimensional coding, lowest bit first. The height is not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SmartFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SmartFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 412
