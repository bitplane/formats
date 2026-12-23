---
id: bitfax
name: "BitFax"
also_known_as: ["BFX"]
kinds: ["fax or scanned page"]
extensions: ["bfx"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BitFax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bitFax"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# BitFax

Fax pages. The tools that know the format link it with the names BitFax and BitWare. Who made it was not found.

## How to recognise it

The file starts with `BIT  FAX` (two spaces), in the 24 files TrID used. The extension is `.bfx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: bitFax](https://sembiance.com/fileFormatSamples/image/bitFax/)

## Original software

None recorded yet.

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md): the usual packing of fax pages; whether this format uses it was not found

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a Bitware entry whose file starts with `BFX` and a zero byte. TrID's real files start differently, so it is not used here.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BitFax), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 70
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BfxBitware`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BfxBitware)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Bitware BitFax page`
