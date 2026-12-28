---
id: ricoh-is30-pig
name: "Ricoh IS30 PIG"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["pig"]
mime_types: []
platforms: []
developers: ["Ricoh"]
first_released: "<=1987"
date_basis: "sourced limit: the scanner is in a buyers' guide of 1987, by the title of the book"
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

# Ricoh IS30 PIG

Scanned pages from the Ricoh IS30, a scanner for documents. They are black and white, or have four greys.

## How to recognise it

Begins with `01 00`. The extension is `.pig`.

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

- [Ricoh fax](../r/ricoh-fax.md): fax pages from the same maker

## Technical specification

Only PNGCrushCS describes it. This was not checked against any other source.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 2 | `01 00` |
| 2 | 1 | 1 for one bit per pixel, else two |
| 3 | 3 | dots per inch, as text |
| 6 | 4 | bytes in a row, as text |
| 10 | 5 | number of rows, as text |
| 17 | 1 | 2 |
| 18 | | pixels, not packed; 0 is white |

## Open questions and notes

None recorded yet.

## Sources

- Date: [APC 1987 Hardware Buyers Guide](https://archive.org/details/apc_1987_hardware_buyers_guide): the scanner was sold with a card for the PC and a program to change the pictures
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/RicohIs30`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/RicohIs30)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 391
