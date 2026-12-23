---
id: luradocument-format
name: "LuraDocument Format"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ldf"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LuraDocument Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# LuraDocument Format

LuraDocument Format appears to be a [TIFF](../t/tiff.md)-based container format for [LuraWave](../l/lurawave.md)-compressed images.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder with a specification checked against IrfanView's LDF.DLL; not independently checked |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: vendor's own software (IrfanView's LDF.DLL, built on LuraTech's SDK).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- Compression: LuraWave (TIFF container, compression 34692)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

LuraDocument Format is apparently not related to the LuraDocument PDF Compressor product.

### Format

May use TIFF compression code 34692.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LuraDocument_Format), CC0
- <https://github.com/Hawkynt/PNGCrushCS/issues/935>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 252
