---
id: skantek-skn
name: "Skantek SKN"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["skn"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software", "developer"]
---

# Skantek SKN

A scanned page or fax in black and white. The name is in XnView's format list. It is probably from Skantek Corporation of Warren, New Jersey, which sold large scanners for drawings in 1985. No source says so directly.

## How to recognise it

PNGCrushCS expects `FF FF 00 01 FF FF FF FE FF FD 00 00` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its author says that written files were checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [NConvert's page](https://www.xnview.com/en/nconvert/) only gives the name.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The site skantek.com belonged to another firm, for bar codes, in 2004.

## Related formats

None known.

## Technical specification

This layout comes only from PNGCrushCS, which does not say what it was worked out from. The header has 740 bytes. The height is at 732 and the width at 736. The page follows with CCITT Group 4 compression, and the bits of each byte are in reverse order.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Skantek`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Skantek)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 409
- [High Technology, October 1985](https://archive.org/details/high-technology-1985-10): Skantek's SK-1010 scanner, for turning drawings into CAD data
