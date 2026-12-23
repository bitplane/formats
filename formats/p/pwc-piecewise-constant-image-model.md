---
id: pwc-piecewise-constant-image-model
name: "PWC (Piecewise-Constant Image Model)"
also_known_as: []
kinds: ["raster"]
extensions: ["pwc"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "PWC (Piecewise-Constant Image Model)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# PWC (Piecewise-Constant Image Model)

PWC (Piecewise-Constant Image Model) is a compressed raster image file format. It works best with images that have a limited number of colors, such as paletted images.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own decoder with a bitstream specification; not independently checked |
| XnView | needs a closed or Windows-only part |

PNGCrushCS says its layout came from: vendor's own software (pwcencode 1.5.1).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- <http://www.caravian.com/research/index.htm> → [pwc.zip](http://www.caravian.com/research/packages/pwc.zip) (Windows binaries)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Does not seem to correctly display most PWC images.)

## Documentation

- Notes: method published: Ausbeck, Proc. IEEE 88(11), 2000, pp. 1779-1789; no file-format document found

### More links

- <http://www.caravian.com/research/index.htm>

## Samples

- <http://www.caravian.com/research/index.htm> → [pwc.zip](http://www.caravian.com/research/packages/pwc.zip) → *.pwc

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PWC_(Piecewise-Constant_Image_Model)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PWC_(Piecewise-Constant_Image_Model)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Pwc>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 148
- <https://dblp1.uni-trier.de/rec/journals/pieee/Ausbeck00.html>
