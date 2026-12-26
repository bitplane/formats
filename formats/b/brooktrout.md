---
id: brooktrout
name: "Brooktrout"
also_known_as: ["BRK", "Brooktrout 301"]
kinds: ["fax or scanned page"]
extensions: ["301", "302", "300", "brk", "brt"]
mime_types: []
platforms: []
developers: ["Brooktrout"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Brooktrout"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["brooktroutFaxImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "original software"]
---

# Brooktrout

Fax pages for the fax cards of Brooktrout.

## How to recognise it

The file starts `BB 01 00 01 C8 00`, in the 7 files TrID used. The extensions are `.301`, `.302`, `.300`, `.brk` and `.brt`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: the 301 form; fax coding from a fixed boundary; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: BrooktroutFax](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax/BrooktroutFaxFile.cs), a reader

## Samples

- [dexvert samples: brooktroutFaxImage](https://sembiance.com/fileFormatSamples/image/brooktroutFaxImage/)

## Original software

None recorded yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages

## Technical specification

From PNGCrushCS; no other source was found, and it does not say where its layout comes from. The header has 128 bytes. The width is at offset 9 and the height at 45, 2 bytes each, little-endian. The page follows with a fax packing, where white is 0.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Brooktrout), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BrooktroutFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 75
- [PNGCrushCS: BrooktroutFax](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax/BrooktroutFaxFile.cs)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Brooktrout fax image`
