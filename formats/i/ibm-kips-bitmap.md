---
id: ibm-kips-bitmap
name: "IBM KIPS bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["kps", "pal", "kpl"]
mime_types: []
platforms: []
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IBM KIPS bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ibmKIPS"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# IBM KIPS bitmap

IBM KIPS bitmap (KPS) is an obscure image file format. It supports paletted images with 8 bits/pixel.

The palette is stored in a separate file, and there are two possible formats for the palette file: .pal and .kpl.

## How to recognise it

KPS files begin with ASCII signature "`DFIMAG00`".

.kpl files also use this signature. .pal files have no signature.

Names other tools give it: `IBM KIPS bitmap`, `IBM Kips :kps:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: drawn in grey: the palette is a separate file it does not read |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [GBM](http://heikon.home.tlink.de/) (Generalised Bitmap Module)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

None found yet.

## Samples

- [dexvert samples: ibmKIPS](https://sembiance.com/fileFormatSamples/image/ibmKIPS/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Examples

To use GBM to convert from KPS/KPL to BMP:
  gbmref example.kps,kpl example.bmp

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IBM_KIPS_bitmap), CC0
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 195
