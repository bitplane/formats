---
id: arn-astronomical-research-network
name: "ARN (Astronomical Research Network)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["arn"]
mime_types: []
platforms: []
developers: []
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "ARN (Astronomical Research Network)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# ARN (Astronomical Research Network)

ARN is an astronomical imagery format associated with an organization named Astronomical Research Network.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; text label, then 8-bit samples; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Amazing Universe](https://archive.org/details/amazing-universe) - A CD-ROM associated with Astronomical Research Network

## Samples

- [STARLITE.ZIP](http://cd.textfiles.com/swsii/112/STARLITE.ZIP) → *.ARN
- STARLITE.ZIP on the swsii CD; the Amazing Universe CD-ROM

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

ARN files have a text-based header, followed by binary data.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ARN_(Astronomical_Research_Network)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ARN_(Astronomical_Research_Network)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Arn`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Arn)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 49
