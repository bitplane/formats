---
id: bmi-zoner
name: "BMI (Zoner)"
also_known_as: []
kinds: ["raster"]
extensions: ["bmi"]
mime_types: []
platforms: []
developers: ["ZONER software"]
first_released: "?1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "BMI (Zoner)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zonerBitmap"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# BMI (Zoner)

BMI (Zoner Bitmap) is a raster image file format associated with graphics applications from Zoner, Inc. It uses [zlib](https://fileformats.archiveteam.org/wiki/zlib) compression.

See also [ZMF (Zoner)](../z/zmf-zoner.md).

## How to recognise it

Files begin with ASCII "`ZonerBMI`".

Names other tools give it: `Zoner BMI Bitmap`, `deark: bmi`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LibreOffice](https://www.libreoffice.org/)
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf) - zmf2svg, etc.
- Some or all versions of [Zoner Photo Studio](https://www.zoner.com/)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Zoner, Inc. website](https://www.zoner.com/)

## Samples

- [Files from LibreOffice/libzmf test set](https://gerrit.libreoffice.org/gitweb?p=libzmf-test.git;a=tree;f=testset/Bitmap;h=dfd3788466d774f3e8be59c58edda16f8c96d28c;hb=HEAD)
- [libzmf](https://wiki.documentfoundation.org/DLP/Libraries/libzmf): src/test/data/bitmap.bmi
- [dexvert samples: zonerBitmap](https://sembiance.com/fileFormatSamples/image/zonerBitmap/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BMI_(Zoner)), CC0
- [deark: `modules/bmi.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bmi.c)
