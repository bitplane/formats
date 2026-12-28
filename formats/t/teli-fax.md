---
id: teli-fax
name: "Teli Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["mh"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Teli Fax

A fax format known only from XnView, which lists it as "Teli Fax". The extension suggests modified Huffman packing, but this was not confirmed.

## How to recognise it

Not recorded yet.

## Versions and variants

Not known.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [NConvert's page](https://www.xnview.com/en/nconvert/) only gives the name.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a "TeliFax" format too, with a header that starts with `TF`. No other source has this header.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 442
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/TeliFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/TeliFax)
