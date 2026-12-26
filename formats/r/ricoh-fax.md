---
id: ricoh-fax
name: "Ricoh Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["001", "ric"]
mime_types: []
platforms: []
developers: ["Ricoh"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "documentation", "samples"]
---

# Ricoh Fax

Fax pages in black and white from a Ricoh product called FaxNet, as far as the text in the files shows.

## How to recognise it

The text `FAXNET / RICOH` is at offset 2. The extensions are `.001` and `.ric`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |
| PNGCrushCS | reads and writes; its source says that it follows XnView |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): how the page is packed
- [Ricoh IS30](../r/ricoh-is30-pig.md): scans from another Ricoh device

## Technical specification

Only PNGCrushCS describes it. The header has 256 bytes and does not give a size. The width is always 1728 pixels, and the height is the number of rows that are found. The rows are packed with Group 3, one-dimensional, with the lowest bit first. This was not checked against any other source.

## Open questions and notes

- PNGCrushCS's source says that its first reader for this format was invented, and that this one replaced it.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/RicohFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/RicohFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 390
