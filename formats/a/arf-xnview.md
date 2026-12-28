---
id: arf-xnview
name: "ARF (XnView)"
also_known_as: []
kinds: ["raster"]
extensions: ["arf"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# ARF (XnView)

A picture that XnView lists only as ARF. Which program made it was not found.

## How to recognise it

The first four bytes are `BB BB BA AD`, according to PNGCrushCS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; 8-bit picture behind a header beginning BB BB BA AD; a different format from Axon's documented .arf; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026.

## Related formats

- [ARF (Axon Raw Format)](../a/arf-axon-raw-format.md): another format with the same extension, which XnView refuses, says PNGCrushCS

## Technical specification

The only source is PNGCrushCS, which worked it out from XnView's behaviour. The header has eight 4-byte numbers, big-endian: the signature, version 2, height, width, type (0 to 2), one of unknown use, the offset of the pixels, and another of unknown use. Pixels are one byte each.

## Open questions and notes

- The [Océ Scan user manual](https://archive.org/details/manualzilla-id-5707682), 2006, lists a format "Arf" and calls it "CADCore format (Hitachi Inc.)". It does not say how the files begin, so it is not known whether that is this format. CADCore also used the [Hitachi Raster Format](../h/hitachi-raster-format.md).

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Arf`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Arf)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 21
- [Océ Scan user manual](https://archive.org/details/manualzilla-id-5707682), 2006, page 127
