---
id: esm-software-pix
name: "Esm Software PIX"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "<=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Esm Software PIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["esmSoftwarePIX"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Esm Software PIX

Esm Software PIX is an image format associated with products (e.g., screen savers) from Esm Software, a Canadian software company. The format is a trivial container for a [JPEG](../j/jpeg.md) file.

## How to recognise it

A PIX file starts with ASCII text "`Esm Software PIX file`". An embedded [JPEG](../j/jpeg.md) file follows, at offset 21.

Names other tools give it: `Esm Software PIX bitmap`, `deark: esm_pix`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | unpacks the pictures inside: takes out the picture; the file is a short text start and then a whole JPEG or PNG |
| XnView | named in its format list, depth unknown |
| deark | stored pictures only |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Esm Software website - 1999 archive](https://web.archive.org/web/19990220085542/<http://ourworld.compuserve.com/homepages/esmsoftware/)>

## Samples

- [Screensavers 98](https://archive.org/details/Screensavers98) → SCREENSAVERS/SWIMSUITS/*.PIX
- [500 Screen Savers Volume 2](https://archive.org/details/500-screen-savers-volume-2) → Software/People/leo.zip → *.pix
- [dexvert samples: esmSoftwarePIX](https://sembiance.com/fileFormatSamples/image/esmSoftwarePIX/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Esm_Software_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Esm_Software_PIX), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 131
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 249
