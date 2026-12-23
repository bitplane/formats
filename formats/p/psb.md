---
id: psb
name: "PSB"
also_known_as: []
kinds: ["raster"]
extensions: ["psb"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "2003"
date_basis: "sourced"
registry_ids:
  just_solve: "PSB"
  pronom: ["fmt/996"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "samples"]
---

# PSB

PSB (Photoshop's Large Document Format) is an image file format supported by [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop) CS and later versions of Photoshop. It is a companion format to [PSD](../p/psd.md). PSB supports larger image sizes (up to 300,000×300,000 pixels), and increases various other limits.

PSB is structurally identical to PSD, except that the version number is 2 instead of 1, and some fields are larger (8 bytes instead of 4, or 4 bytes instead of 2).

## How to recognise it

PSB files begin with bytes `'8' 'B' 'P' 'S' 0x00 0x02`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Adobe Photoshop Large Document Format | not given | [fmt/996](https://pronom.nationalarchives.gov.uk/fmt/996) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [Adobe Photoshop File Formats Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PSB>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PSB), CC0
